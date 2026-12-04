"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { featuredIndex, products, type Product } from "@/data/products";
import {
  addItem,
  countItems,
  parseCart,
  setItemQuantity,
  totalPrice,
  type CartItem,
} from "@/lib/cart";

/* two contexts so cart updates don't re-render the shelf */

type FlavourContextValue = {
  active: Product;
  activeIndex: number;
  move: (offset: number) => void;
  shelfMoving: boolean;
  setShelfMoving: (moving: boolean) => void;
};

type CartContextValue = {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
};

const FlavourContext = createContext<FlavourContextValue | null>(null);
const CartContext = createContext<CartContextValue | null>(null);

const wrap = (i: number) => ((i % products.length) + products.length) % products.length;

/* cart saved in localStorage, synced between tabs */
const STORAGE_KEY = "nitro-cart";
const CHANGE_EVENT = "nitro-cart-change";
const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
};
const readCart = () => localStorage.getItem(STORAGE_KEY) ?? "[]";
const readServerCart = () => "[]";

function writeCart(update: (items: CartItem[]) => CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(update(parseCart(readCart()))));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function ShopProvider({ children }: { children: ReactNode }) {
  return (
    <FlavourProvider>
      <CartProvider>{children}</CartProvider>
    </FlavourProvider>
  );
}

function FlavourProvider({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(featuredIndex);
  const [shelfMoving, setShelfMoving] = useState(false);
  const move = useCallback((offset: number) => setActiveIndex((i) => wrap(i + offset)), []);

  const value = useMemo<FlavourContextValue>(
    () => ({ active: products[activeIndex], activeIndex, move, shelfMoving, setShelfMoving }),
    [activeIndex, move, shelfMoving],
  );
  return <FlavourContext value={value}>{children}</FlavourContext>;
}

function CartProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const rawCart = useSyncExternalStore(subscribe, readCart, readServerCart);

  const value = useMemo<CartContextValue>(() => {
    const cart = parseCart(rawCart);
    return {
      cart,
      cartCount: countItems(cart),
      cartTotal: totalPrice(cart),
      addToCart: (id) => writeCart((items) => addItem(items, id)),
      setQuantity: (id, quantity) => writeCart((items) => setItemQuantity(items, id, quantity)),
      clearCart: () => writeCart(() => []),
      cartOpen,
      setCartOpen,
    };
  }, [rawCart, cartOpen]);
  return <CartContext value={value}>{children}</CartContext>;
}

export function useFlavour() {
  const context = useContext(FlavourContext);
  if (!context) throw new Error("useFlavour must be used inside <ShopProvider>");
  return context;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <ShopProvider>");
  return context;
}
