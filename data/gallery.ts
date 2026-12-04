export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** "photo" fills the tile, "can" sits on a coloured glow */
  kind: "photo" | "can";
  /** Glow colour behind a can */
  glow?: string;
  /** Grid size: big = 2×2, wide = 2×1, tall = 1×2, single = 1×1 */
  size: "big" | "wide" | "tall" | "single";
  /** Image size in px (the lightbox shows it at its own aspect ratio) */
  width: number;
  height: number;
};

/**
 * All images come from the Figma file. Desktop grid (4 columns):
 *   athlete athlete green red
 *   athlete athlete green sky
 *   label   label   eng   blue
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "athlete",
    width: 1024,
    height: 1009,
    src: "/images/athlete.webp",
    alt: "Football player dribbling a ball through smoke",
    caption: "Fuel for the final minute",
    kind: "photo",
    size: "big",
  },
  {
    id: "green",
    width: 327,
    height: 823,
    src: "/images/cans/can-green.png",
    alt: "Nitro Green can",
    caption: "Nitro Green",
    kind: "can",
    glow: "#e0e600",
    size: "tall",
  },
  {
    id: "red",
    width: 278,
    height: 683,
    src: "/images/cans/can-red.png",
    alt: "Nitro Red can",
    caption: "Nitro Red",
    kind: "can",
    glow: "#ff2a2a",
    size: "single",
  },
  {
    id: "sky",
    src: "/images/cans/can-sky.png",
    alt: "Nitro Sky can",
    caption: "Nitro Sky",
    kind: "can",
    glow: "#00b2ff",
    size: "single",
    width: 278,
    height: 683,
  },
  {
    id: "label",
    width: 1705,
    height: 1017,
    src: "/images/can/label.webp",
    alt: "The NITRO lightning label artwork",
    caption: "The lightning label",
    kind: "photo",
    size: "wide",
  },
  {
    id: "eng",
    src: "/images/cans/can-eng.png",
    alt: "Nitro ENG can",
    caption: "Nitro ENG",
    kind: "can",
    glow: "#ff8000",
    size: "single",
    width: 235,
    height: 578,
  },
  {
    id: "blue",
    src: "/images/cans/can-blue.png",
    alt: "Nitro Blue can",
    caption: "Nitro Blue",
    kind: "can",
    glow: "#2a4bff",
    size: "single",
    width: 235,
    height: 578,
  },
];
