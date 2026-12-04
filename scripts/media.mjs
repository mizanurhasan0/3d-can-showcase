/* screenshots + gif for readme. needs ffmpeg and a server on :3100 */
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

// made-up buyer for the checkout screenshots
async function fillCheckout(page) {
  const fields = {
    "Full name": "Alex Rahman",
    Phone: "01700 000000",
    Email: "alex@example.com",
    Address: "12 Lake Road",
    City: "Dhaka",
  };
  for (const [label, value] of Object.entries(fields)) await page.getByLabel(label).fill(value);
  await page.evaluate(() => document.activeElement.blur());
}

async function scrollTo(page, y, wait = 1500) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(wait);
}
const top = (page, selector, navbar = 90) =>
  page.evaluate(
    ([s, gap]) => document.querySelector(s).getBoundingClientRect().top + scrollY - gap,
    [selector, navbar],
  );

{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const shot = (name) => page.screenshot({ path: `${out}/${name}.jpg`, quality: 82 });
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(2500);

  await shot("hero");
  await scrollTo(page, 900);
  await shot("about");
  await scrollTo(page, 1800);
  await shot("shop");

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

  // the cart still has the can added above
  await page.goto(`${url}/checkout`, { waitUntil: "load" });
  await fillCheckout(page);
  await page.waitForTimeout(1000);
  await shot("checkout");
  await page.getByRole("button", { name: /Place order/ }).click();
  await page.waitForTimeout(1000);
  await shot("order");
  await page.close();
}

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

// mobile checkout: summary, form, confirmation
{
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const tmp = mkdtempSync(join(tmpdir(), "nitro-checkout-"));
  const shot = async (i) => {
    await page.waitForTimeout(1000);
    await page.screenshot({ path: join(tmp, `${i}.png`) });
  };
  await page.goto(`${url}/checkout`);
  await page.evaluate(() => localStorage.setItem("nitro-cart", '[{"id":"green","quantity":2}]'));
  await page.reload();
  await shot(0);
  await fillCheckout(page);
  await page.getByRole("button", { name: /Place order/ }).scrollIntoViewIfNeeded();
  await shot(1);
  await page.getByRole("button", { name: /Place order/ }).click();
  await shot(2);
  const pads = [0, 1, 2].map((i) => `[${i}]scale=390:-1,pad=iw+24:ih:12:0:0x0b0b0b[s${i}]`);
  ffmpeg(
    ...[0, 1, 2].flatMap((i) => ["-i", join(tmp, `${i}.png`)]),
    "-filter_complex",
    `${pads.join(";")};[s0][s1][s2]hstack=3`,
    "-q:v",
    "3",
    `${out}/checkout-mobile.jpg`,
  );
  rmSync(tmp, { recursive: true });
  await page.close();
}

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
  await page.waitForTimeout(2800);
  await page.mouse.move(640, 400);
  for (let screen = 0; screen < 2; screen++) {
    await page.mouse.wheel(0, 800);
    await page.waitForTimeout(2600);
  }
  for (const flavour of ["Show Nitro Sky", "Show Nitro Blue"]) {
    await page.getByRole("button", { name: flavour }).click();
    await page.waitForTimeout(1500);
  }
  await cdp.send("Page.stopScreencast");
  await page.close();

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
