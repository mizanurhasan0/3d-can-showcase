"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/data/products";
import { useScrollLock } from "@/hooks/useScrollLock";
import { CartLine } from "./CartLine";
import { useCart } from "./ShopProvider";

/*
 * Slide in / slide out, pure CSS:
 *  - `open:` is the shown state, `starting:open:` where opening starts from
 *  - `transition-discrete` keeps the dialog on screen (display / top layer)
 *    until the closing slide has finished
 * The backdrop fades its colour and blur the same way.
 */
const drawerClasses = [
  "fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[420px] bg-panel text-white",
  "translate-x-full open:translate-x-0 starting:open:translate-x-full",
  "transition-[translate,display,overlay] transition-discrete duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
  "backdrop:bg-black/0 backdrop:backdrop-blur-none open:backdrop:bg-black/70 open:backdrop:backdrop-blur-sm",
  "starting:open:backdrop:bg-black/0 starting:open:backdrop:backdrop-blur-none",
  "backdrop:transition-[background-color,backdrop-filter,display,overlay] backdrop:transition-discrete backdrop:duration-500",
  "motion-reduce:transition-none motion-reduce:backdrop:transition-none",
].join(" ");

/**
 * Cart panel on the right. Uses the native <dialog> element, so focus is
 * trapped inside and Escape closes it for free.
 */
export function CartDrawer() {
  const { cart, cartCount, cartTotal, setQuantity, cartOpen, setCartOpen } = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useScrollLock(cartOpen);
  useEffect(() => {
    const dialog = dialogRef.current!;
    if (cartOpen && !dialog.open) dialog.showModal();
    if (!cartOpen && dialog.open) dialog.close();
  }, [cartOpen]);

  const close = () => setCartOpen(false);

  return (
    <dialog
      ref={dialogRef}
      onClose={close}
      // Click on the dark backdrop closes the cart
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="cart-title"
      className={drawerClasses}
    >
      <div className="flex h-full flex-col p-24 lg:p-32">
        <div className="flex items-center justify-between">
          <h2 id="cart-title" className="font-display fs-28 text-brand lg:fs-32">
            Your cart
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="flex size-40 items-center justify-center fs-24 transition-colors hover:text-brand"
          >
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-16 text-center">
            <p className="fs-18 text-white/70">Your cart is empty.</p>
            <Button href="#shop" variant="brand" onClick={close}>
              Shop the range
            </Button>
          </div>
        ) : (
          <>
            <ul className="mt-24 flex-1 divide-y divide-white/10 overflow-y-auto">
              {cart.map((item) => (
                <CartLine key={item.id} item={item} setQuantity={setQuantity} />
              ))}
            </ul>

            <div className="border-t border-white/10 pt-20">
              <div className="flex items-center justify-between fs-18">
                <span>
                  Total ({cartCount} {cartCount === 1 ? "can" : "cans"})
                </span>
                <span className="font-extrabold">{formatPrice(cartTotal)}</span>
              </div>
              <Button href="/checkout" className="mt-20 w-full">
                Checkout
              </Button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
