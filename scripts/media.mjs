/**
 * Captures the README media into docs/media/: desktop screenshots, a mobile
 * strip and an animated GIF of the scroll story (Google Chrome via
 * Playwright, GIF made with ffmpeg).
 *
 *   pnpm media                     # against http://localhost:3100
 *   pnpm media https://my.site     # against any URL
 *
 * Needs `ffmpeg` on the PATH (brew install ffmpeg).
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3100";
const out = "docs/media";
mkdirSync(out, { recursive: true });

const ffmpeg = (...args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args]);
const browser = await chromium.launch({ channel: "chrome" });

/** Scrolls the page (Lenis follows native scrolls) and lets it settle */
async function scrollTo(page, y, wait = 1500) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(wait);
}
/** Page position of a section, minus room for the fixed navbar */
const top = (page, selector, navbar = 90) =>
  page.evaluate(
    ([s, gap]) => document.querySelector(s).getBoundingClientRect().top + scrollY - gap,
    [selector, navbar],
  );

// ---- Desktop screenshots ---------------------------------------------------
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const shot = (name) => page.screenshot({ path: `${out}/${name}.jpg`, quality: 82 });
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(2500); // intro animation

  await shot("hero");
  await scrollTo(page, 900);
  await shot("about");
  await scrollTo(page, 1800);
  await shot("shop");

  // Add the middle flavour: the button shows on hover, then the cart opens
  await page.mouse.move(720, 600);
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.waitForTimeout(1500);
  await shot("cart");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(800);

  await scrollTo(page, await top(page, "#gallery"));
  await shot("gallery");
  await page
    .getByRole("button", { name: /^Open image/ })
    .first()
    .click();
  await page.waitForTimeout(1000);
  await shot("lightbox");
  await page.keyboard.press("Escape");

  await scrollTo(page, await top(page, "#contact"));
  await shot("contact");
  await page.close();
}

// ---- Mobile strip: five screens side by side --------------------------------
{
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const tmp = mkdtempSync(join(tmpdir(), "nitro-mobile-"));
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(2500);
  const stops = [0, 844, 1688, await top(page, "#gallery", 70), await top(page, "#contact", 70)];
  for (const [i, y] of stops.entries()) {
    await scrollTo(page, y);
    await page.screenshot({ path: join(tmp, `${i}.png`) });
  }
  // 5 × 390 px wide with a 24 px dark gap between screens
  const inputs = stops.flatMap((_, i) => ["-i", join(tmp, `${i}.png`)]);
  const pads = stops.map((_, i) => `[${i}]scale=390:-1,pad=iw+24:ih:12:0:0x0b0b0b[s${i}]`);
  ffmpeg(
    ...inputs,
    "-filter_complex",
    `${pads.join(";")};${stops.map((_, i) => `[s${i}]`).join("")}hstack=${stops.length}`,
    "-q:v",
    "3",
    `${out}/mobile.jpg`,
  );
  rmSync(tmp, { recursive: true });
  await page.close();
}

// ---- GIF: the scroll story, recorded in real time ---------------------------
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const cdp = await page.context().newCDPSession(page);
  const tmp = mkdtempSync(join(tmpdir(), "nitro-gif-"));
  const frames = [];
  cdp.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
    const file = join(tmp, `${String(frames.length).padStart(4, "0")}.jpg`);
    writeFileSync(file, Buffer.from(data, "base64"));
    frames.push({ file, time: metadata.timestamp });
    cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
  });

  await page.goto(url, { waitUntil: "domcontentloaded" });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 85, everyNthFrame: 1 });
  await page.waitForTimeout(2800); // hero intro
  await page.mouse.move(640, 400);
  for (let screen = 0; screen < 2; screen++) {
    await page.mouse.wheel(0, 800); // Lenis glides, then snaps to the next screen
    await page.waitForTimeout(2600);
  }
  // Shop: step through two flavours
  for (const flavour of ["Show Nitro Sky", "Show Nitro Blue"]) {
    await page.getByRole("button", { name: flavour }).click();
    await page.waitForTimeout(1500);
  }
  await cdp.send("Page.stopScreencast");
  await page.close();

  // Frames come only when the page changes: hold each until the next one
  const list = frames.map((f, i) => {
    const next = frames[i + 1]?.time ?? f.time + 1;
    return `file '${f.file}'\nduration ${(next - f.time).toFixed(3)}`;
  });
  writeFileSync(join(tmp, "list.txt"), `${list.join("\n")}\nfile '${frames.at(-1).file}'\n`);
  ffmpeg(
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    join(tmp, "list.txt"),
    "-vf",
    "fps=14,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle",
    "-loop",
    "0",
    `${out}/story.gif`,
  );
  rmSync(tmp, { recursive: true });
}

await browser.close();
console.log(`Saved to ${out}/`);
