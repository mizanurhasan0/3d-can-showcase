import { Outfit } from "next/font/google";
import localFont from "next/font/local";

export const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "800"],
  variable: "--font-outfit",
  display: "swap",
});

/* Sakana is free for personal use only */
export const sakana = localFont({
  src: "../app/fonts/Sakana.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-sakana",
  display: "swap",
});

export const fontVariables = `${outfit.variable} ${sakana.variable}`;
