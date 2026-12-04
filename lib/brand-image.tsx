import { readFile } from "node:fs/promises";
import { join } from "node:path";

/* used by favicon and og image */

export const BRAND = "#e0e600";

export async function sakanaFont() {
  return {
    name: "Sakana",
    data: await readFile(join(process.cwd(), "app/fonts/Sakana.ttf")),
    style: "normal" as const,
    weight: 400 as const,
  };
}

export async function greenCanImage() {
  const data = await readFile(join(process.cwd(), "public/images/cans/can-green.png"));
  return `data:image/png;base64,${data.toString("base64")}`;
}
