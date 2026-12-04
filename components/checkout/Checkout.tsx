"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { CartLine } from "@/components/shop/CartLine";
import { useCart } from "@/components/shop/ShopProvider";
import { Button } from "@/components/ui/Button";
import { Field, fieldClass } from "@/components/ui/Field";
import { formatPrice } from "@/data/products";
import { cn } from "@/lib/cn";
import {
  emptyDelivery,
  validateDelivery,
  type Delivery,
  type DeliveryErrors,
} from "@/lib/checkout";

const card = "rounded-[24px] border border-white/10 bg-panel p-16 sm:p-32";
const cardTitle = "font-display fs-24 tracking-[-0.02em]";

const inputs: {
  key: keyof Delivery;
  label: string;
  placeholder: string;
  autoComplete: string;
  type?: "tel" | "email";
  wide?: boolean;
}[] = [
  { key: "name", label: "Full name", placeholder: "Your name", autoComplete: "name", wide: true },
  {
    key: "phone",
    label: "Phone",
    placeholder: "+880 1700 000000",
    autoComplete: "tel",
    type: "tel",
  },
  {
    key: "email",
    label: "Email",
    placeholder: "you@example.com",
    autoComplete: "email",
    type: "email",
  },
  {
    key: "address",
    label: "Address",
    placeholder: "House, road, area",
    autoComplete: "street-address",
    wide: true,
  },
  {
    key: "city",
    label: "City",
    placeholder: "Your city",
    autoComplete: "address-level2",
    wide: true,
  },
];

type Order = { number: string; total: number; name: string };

// The cart lives in localStorage, which the server can't see
const noSubscribe = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );

/** Delivery details + order summary. Demo only: nothing is sent anywhere. */
export function Checkout() {
  const { cart, cartCount, cartTotal, setQuantity, clearCart } = useCart();
  const hydrated = useHydrated();
  const [fields, setFields] = useState(emptyDelivery);
  const [errors, setErrors] = useState<DeliveryErrors>({});
  const [order, setOrder] = useState<Order | null>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!order) return;
    window.scrollTo({ top: 0 });
    doneRef.current?.focus({ preventScroll: true });
  }, [order]);

  const update = (key: keyof Delivery, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const placeOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateDelivery(fields);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setOrder({
      number: `NT-${Date.now().toString(36).slice(-6).toUpperCase()}`,
      total: cartTotal,
      name: fields.name.trim(),
    });
    clearCart();
  };

  if (!hydrated) return <p className="py-80 text-center text-white/60">Loading your cart…</p>;

  if (order) {
    return (
      <section
        className={cn(
          card,
          "animate-rise-quick mx-auto flex max-w-[560px] flex-col items-center text-center",
        )}
      >
        <span
          aria-hidden
          className="animate-swap flex size-64 items-center justify-center rounded-full bg-brand text-[30px] text-ink"
        >
          ✓
        </span>
        <h1
          ref={doneRef}
          tabIndex={-1}
          className="mt-24 font-display text-[32px] leading-tight text-brand outline-none sm:text-[40px]"
        >
          Thank you!
        </h1>
        <p className="mt-12 [overflow-wrap:anywhere] break-words text-white/70">
          {order.name}, your order is confirmed.
        </p>
        <dl className="mt-24 w-full divide-y divide-white/10 border-y border-white/10">
          <div className="flex justify-between gap-16 py-12">
            <dt className="text-white/60">Order number</dt>
            <dd className="font-extrabold">{order.number}</dd>
          </div>
          <div className="flex justify-between gap-16 py-12">
            <dt className="text-white/60">Total</dt>
            <dd className="font-extrabold">{formatPrice(order.total)}</dd>
          </div>
        </dl>
        <p className="mt-20 fs-ui-13 text-white/60">
          This is a demo store, so no order was placed and no payment was taken.
        </p>
        <Button href="/#shop" className="mt-24">
          Back to shop
        </Button>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section
        className={cn(
          card,
          "animate-rise-quick mx-auto flex max-w-[560px] flex-col items-center text-center",
        )}
      >
        <h1 className="font-display text-[32px] leading-tight text-brand">Checkout</h1>
        <p className="mt-12 text-white/70">Your cart is empty.</p>
        <Button href="/#shop" className="mt-24">
          Shop the range
        </Button>
      </section>
    );
  }

  return (
    <>
      <h1 className="animate-rise-quick font-display text-[40px] leading-none tracking-[-0.03em] text-brand sm:text-[56px]">
        Checkout
      </h1>
      <div className="mt-32 grid items-start gap-24 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-32">
        {/* First on phones and tablets, right column on desktop */}
        <section
          aria-labelledby="summary-title"
          className={cn(
            card,
            "animate-rise-quick [--delay:80ms] lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1",
          )}
        >
          <h2 id="summary-title" className={cardTitle}>
            Order summary
          </h2>
          <ul className="mt-8 divide-y divide-white/10">
            {cart.map((item) => (
              <CartLine key={item.id} item={item} setQuantity={setQuantity} loading="eager" />
            ))}
          </ul>
          <dl className="border-t border-white/10 pt-16">
            <div className="flex justify-between text-white/60">
              <dt>
                Subtotal ({cartCount} {cartCount === 1 ? "can" : "cans"})
              </dt>
              <dd>{formatPrice(cartTotal)}</dd>
            </div>
            <div className="mt-8 flex justify-between text-white/60">
              <dt>Delivery</dt>
              <dd>Free</dd>
            </div>
            <div className="mt-16 flex justify-between fs-20 font-extrabold">
              <dt>Total</dt>
              <dd className="text-brand">{formatPrice(cartTotal)}</dd>
            </div>
          </dl>
        </section>

        <form
          noValidate
          onSubmit={placeOrder}
          aria-labelledby="delivery-title"
          className={cn(card, "animate-rise-quick [--delay:160ms] lg:col-start-1 lg:row-start-1")}
        >
          <h2 id="delivery-title" className={cardTitle}>
            Delivery details
          </h2>
          <div className="mt-24 grid gap-24 sm:grid-cols-2">
            {inputs.map(({ key, label, wide, ...input }) => (
              <Field
                key={key}
                label={label}
                error={errors[key]}
                className={wide ? "sm:col-span-2" : undefined}
              >
                {(props) => (
                  <input
                    {...props}
                    {...input}
                    name={key}
                    required
                    value={fields[key]}
                    onChange={(e) => update(key, e.target.value)}
                    className={fieldClass}
                  />
                )}
              </Field>
            ))}
          </div>
          <p className="mt-24 rounded-[12px] border border-white/10 p-16 fs-ui-14 text-white/70">
            Payment: <span className="text-white">Cash on delivery</span> (demo store, nothing is
            charged)
          </p>
          <Button type="submit" className="mt-24 w-full gap-8">
            {/* Shopping bag */}
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-[18px] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 8h14l-1 13H6L5 8Z" />
              <path d="M9 10V7a3 3 0 0 1 6 0v3" />
            </svg>
            Place order · {formatPrice(cartTotal)}
          </Button>
        </form>
      </div>
    </>
  );
}
