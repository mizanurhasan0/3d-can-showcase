"use client";

import { cn } from "@/lib/cn";
import { useCart } from "./ShopProvider";

/**
 * Floating cart button (bottom-right). The Figma design has no cart icon,
 * so it only appears once something is in the cart.
 */
export function CartButton() {
  const { cartCount, setCartOpen } = useCart();

  return (
    <button
      type="button"
      onClick={() => setCartOpen(true)}
      aria-label={`Open cart, ${cartCount} items`}
      className={cn(
        "fixed right-20 bottom-20 z-40 flex h-48 items-center gap-10 rounded-full bg-brand px-20 fs-16 font-medium text-ink shadow-[0_8px_30px_rgb(224_230_0/0.35)] transition-all duration-300 hover:bg-white lg:right-88 lg:bottom-40",
        cartCount > 0
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-[150%] opacity-0",
      )}
    >
      <span aria-hidden>Cart</span>
      <span
        key={cartCount}
        className="animate-swap flex size-26 items-center justify-center rounded-full bg-ink fs-13 font-extrabold text-brand"
      >
        {cartCount}
      </span>
    </button>
  );
}
