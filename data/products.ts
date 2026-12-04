export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  /* hue over the green label, null = original */
  hue: string | null;
};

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

export const featuredIndex = products.findIndex((p) => p.id === "green");

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const formatPrice = (price: number) => `${price.toFixed(2)} $`;
