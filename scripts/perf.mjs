/**
 * Measures the page's Core Web Vitals in Google Chrome (via Playwright).
 *
 *   pnpm perf                      # against http://localhost:3100
 *   pnpm perf https://my.site      # against any URL
 *
 * Run it against a production build (`pnpm build && pnpm start`), not
 * `pnpm dev`. Mobile uses the same throttling as Lighthouse's mobile
 * test: 4× slower CPU, 150 ms latency, 1.6 Mbps download.
 * Each profile loads the page 3 times and reports the median.
 */
import { chromium, devices } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3100";
const RUNS = 3;

const profiles = [
  { name: "Desktop", context: { viewport: { width: 1440, height: 900 } } },
  {
    name: "Mobile (slow 4G, 4× CPU)",
    context: { ...devices["Pixel 7"] },
    throttle: { cpu: 4, latency: 150, download: (1.6 * 1024 * 1024) / 8, upload: (750 * 1024) / 8 },
  },
];

/** Runs in the page before anything else: records LCP, CLS and long tasks. */
function observeVitals() {
  const vitals = { lcp: 0, cls: 0, longTasks: [] };
  window.__vitals = vitals;
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) vitals.lcp = entry.startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) if (!entry.hadRecentInput) vitals.cls += entry.value;
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries())
      vitals.longTasks.push({ start: entry.startTime, duration: entry.duration });
  }).observe({ type: "longtask", buffered: true });
}

/** Reads the results inside the page. */
function readVitals() {
  const nav = performance.getEntriesByType("navigation")[0];
  const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
  const resources = performance.getEntriesByType("resource");
  const bytes = (list) => list.reduce((sum, r) => sum + (r.transferSize || 0), 0);
  const { lcp, cls, longTasks } = window.__vitals;
  return {
    ttfb: nav.responseStart,
    fcp,
    lcp,
    cls,
    // Total Blocking Time: the part of each long task after FCP above 50 ms
    tbt: longTasks
      .filter((t) => t.start >= fcp)
      .reduce((sum, t) => sum + Math.max(0, t.duration - 50), 0),
    load: nav.loadEventEnd,
    requests: resources.length + 1,
    totalKB: (bytes(resources) + nav.transferSize) / 1024,
    jsKB: bytes(resources.filter((r) => r.name.endsWith(".js"))) / 1024,
  };
}

const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

const browser = await chromium.launch({ channel: "chrome" });
const rows = [];

for (const profile of profiles) {
  const results = [];
  for (let i = 0; i < RUNS; i++) {
    const context = await browser.newContext(profile.context);
    const page = await context.newPage();
    if (profile.throttle) {
      const cdp = await context.newCDPSession(page);
      await cdp.send("Network.enable");
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: profile.throttle.latency,
        downloadThroughput: profile.throttle.download,
        uploadThroughput: profile.throttle.upload,
      });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: profile.throttle.cpu });
    }
    await page.addInitScript(observeVitals);
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(3000); // let late paints and long tasks land
    results.push(await page.evaluate(readVitals));
    await context.close();
  }
  const pick = (key) => median(results.map((r) => r[key]));
  rows.push({
    Profile: profile.name,
    TTFB: `${Math.round(pick("ttfb"))} ms`,
    FCP: `${(pick("fcp") / 1000).toFixed(2)} s`,
    LCP: `${(pick("lcp") / 1000).toFixed(2)} s`,
    TBT: `${Math.round(pick("tbt"))} ms`,
    CLS: pick("cls").toFixed(3),
    Load: `${(pick("load") / 1000).toFixed(2)} s`,
    Requests: pick("requests"),
    "Total (KB)": Math.round(pick("totalKB")),
    "JS (KB)": Math.round(pick("jsKB")),
  });
}

await browser.close();

console.table(rows);
// Markdown table, ready to paste into the README
const keys = Object.keys(rows[0]);
console.log(`\n| ${keys.join(" | ")} |\n| ${keys.map(() => "---").join(" | ")} |`);
for (const row of rows) console.log(`| ${keys.map((k) => row[k]).join(" | ")} |`);
