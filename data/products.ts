export type Product = {
  id: string;
  name: string;
  /** Taste line under the name (Figma shows "High intensity" for all) */
  description: string;
  /** Price in USD */
  price: number;
  /** Upright can exported from Figma (includes its side shadow) */
  image: string;
  /**
   * Label colour. Figma makes every flavour from the green label by laying
   * this colour on top with the "hue" blend mode. `null` = original green.
   */
  hue: string | null;
};

/** Same order as the Figma shop row (left → right). */
export const products: Product[] = [
  {
    id: "eng",
    name: "Nitro ENG",
    description: "Orange blast",
    price: 10.58,
    image: "/images/cans/can-eng.png",
    hue: "#ff8000",
  },
  {
    id: "red",
    name: "Nitro Red",
    description: "Wild berry rush",
    price: 11,
    image: "/images/cans/can-red.png",
    hue: "#ff0000",
  },
  {
    id: "green",
    name: "Nitro Green",
    description: "Original charge",
    price: 12,
    image: "/images/cans/can-green.png",
    hue: null,
  },
  {
    id: "sky",
    name: "Nitro Sky",
    description: "Icy lemon lift",
    price: 11,
    image: "/images/cans/can-sky.png",
    hue: "#00b2ff",
  },
  {
    id: "blue",
    name: "Nitro Blue",
    description: "Blue raspberry",
    price: 10.58,
    image: "/images/cans/can-blue.png",
    hue: "#0004ff",
  },
];

/** The flavour shown in the middle of the shelf at first (as in Figma). */
export const featuredIndex = products.findIndex((p) => p.id === "green");

export const getProduct = (id: string) => products.find((p) => p.id === id);

/** "12.00 $" — the price format used in the design. */
export const formatPrice = (price: number) => `${price.toFixed(2)} $`;
