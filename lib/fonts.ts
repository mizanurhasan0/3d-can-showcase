import { Outfit } from "next/font/google";
import localFont from "next/font/local";

/** Body / UI font — "Outfit" (Regular 400, Medium 500) in the design. */
export const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "800"],
  variable: "--font-outfit",
  display: "swap",
});

/**
 * Display font — "Sakana" by Drizy Studio (only a Regular weight exists).
 * Used for the logo, the big "NITRO" headline and "Since 2002 producing".
 * License: free for personal use (1001Fonts FFP) — fine for a portfolio/test
 * project, needs the author's permission for commercial use.
 */
export const sakana = localFont({
  src: "../app/fonts/Sakana.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-sakana",
  display: "swap",
});

export const fontVariables = `${outfit.variable} ${sakana.variable}`;
