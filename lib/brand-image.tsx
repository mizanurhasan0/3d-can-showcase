import { readFile } from "node:fs/promises";
import { join } from "node:path";

/*
 * Shared bits for the generated images (favicon, Open Graph card).
 * They run at build time on the server, so reading local files is fine.
 * Paths are written out in full so the bundler knows exactly which files are used.
 */

export const BRAND = "#e0e600";

/** The Sakana display font, for ImageResponse `fonts`. */
export async function sakanaFont() {
  return {
    name: "Sakana",
    data: await readFile(join(process.cwd(), "app/fonts/Sakana.ttf")),
    style: "normal" as const,
    weight: 400 as const,
  };
}

/** The green can as a data URL (ImageResponse needs absolute image sources). */
export async function greenCanImage() {
  const data = await readFile(join(process.cwd(), "public/images/cans/can-green.png"));
  return `data:image/png;base64,${data.toString("base64")}`;
}
