"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatPrice, getProduct } from "@/data/products";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useCart } from "./ShopProvider";

const qtyButton =
  "flex size-32 items-center justify-center border border-white/30 fs-16 transition-colors hover:border-brand hover:text-brand";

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
 * Checkout is a demo: there is no payment backend.
 */
export function CartDrawer() {
  const { cart, cartCount, cartTotal, setQuantity, clearCart, cartOpen, setCartOpen } = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [ordered, setOrdered] = useState(false);

  useScrollLock(cartOpen);
  useEffect(() => {
    const dialog = dialogRef.current!;
    if (cartOpen && !dialog.open) dialog.showModal();
    if (!cartOpen && dialog.open) dialog.close();
  }, [cartOpen]);

  const close = () => setCartOpen(false);

  const checkout = () => {
    clearCart();
    setOrdered(true);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={close}
      // Click on the dark backdrop closes the cart
      onClick={(e) => e.target === e.currentTarget && close()}
      // Reset the "Thank you" screen only once the panel has slid out
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && !e.currentTarget.open) setOrdered(false);
      }}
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

        {ordered ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-16 text-center">
            <p className="font-display fs-28 text-brand">Thank you!</p>
            <p className="max-w-280 fs-16 text-white/70">
              This is a demo store, so no order was placed and no payment was taken.
            </p>
            <Button variant="outline" onClick={close}>
              Back to shop
            </Button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-16 text-center">
            <p className="fs-18 text-white/70">Your cart is empty.</p>
            <Button href="#shop" variant="brand" onClick={close}>
              Shop the range
            </Button>
          </div>
        ) : (
          <>
            <ul className="mt-24 flex-1 divide-y divide-white/10 overflow-y-auto">
              {cart.map((item) => {
                const product = getProduct(item.id)!;
                return (
                  <li key={item.id} className="flex items-center gap-16 py-16">
                    <div className="relative h-90 w-50 shrink-0">
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        sizes="60px"
                        className="object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-display fs-18">{product.name}</p>
                      <p className="fs-14 text-white/60">{formatPrice(product.price)}</p>
                      <div className="mt-8 flex items-center gap-8">
                        <button
                          type="button"
                          className={qtyButton}
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                          aria-label={`Remove one ${product.name}`}
                        >
                          −
                        </button>
                        <span className="w-24 text-center fs-16" aria-label="Quantity">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className={qtyButton}
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                          aria-label={`Add one ${product.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-8">
                      <p className="fs-16 font-extrabold">
                        {formatPrice(product.price * item.quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => setQuantity(item.id, 0)}
                        className="fs-ui-13 text-white/70 underline transition-colors hover:text-brand"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-white/10 pt-20">
              <div className="flex items-center justify-between fs-18">
                <span>
                  Total ({cartCount} {cartCount === 1 ? "can" : "cans"})
                </span>
                <span className="font-extrabold">{formatPrice(cartTotal)}</span>
              </div>
              <Button variant="brand" onClick={checkout} className="mt-20 w-full">
                Checkout
              </Button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
