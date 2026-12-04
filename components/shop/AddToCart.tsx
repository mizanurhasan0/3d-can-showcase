"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useCart } from "./ShopProvider";

const OPEN_CART_AFTER = 450;
const ADDED_FOR = 1600;

export function AddToCart({ productId }: { productId: string }) {
  const { addToCart, setCartOpen } = useCart();
  const [added, setAdded] = useState(false);
  const timers = useRef<number[]>([]);

  // clear timers on unmount
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const add = () => {
    timers.current.forEach(clearTimeout);
    addToCart(productId);
    setAdded(true);
    timers.current = [
      window.setTimeout(() => setCartOpen(true), OPEN_CART_AFTER),
      window.setTimeout(() => setAdded(false), ADDED_FOR),
    ];
  };

  return (
    <Button
      variant="brand"
      onClick={add}
      className={cn("min-w-170", added && "animate-swap bg-white")}
    >
      {added ? "Added ✓" : "Add to cart"}
    </Button>
  );
}
