import type { Metadata } from "next";
import Link from "next/link";
import { Checkout } from "@/components/checkout/Checkout";
import { ShopProvider } from "@/components/shop/ShopProvider";

export const metadata: Metadata = {
  title: "Checkout — NITRO",
  description: "Delivery details and order summary for your NITRO cans.",
  alternates: { canonical: "/checkout" },
  robots: { index: false },
};

/* plain pixel spacing here, the figma scaling made inputs too small on some screens */
export default function CheckoutPage() {
  return (
    <ShopProvider>
      <div className="mx-auto min-h-dvh w-full max-w-[1120px] px-16 pb-64 [--spacing:1px] sm:px-32">
        <header className="flex items-center justify-between py-20 sm:py-32">
          <Link href="/" className="font-display fs-24 tracking-[-0.03em] text-brand">
            Nitro
          </Link>
          <Link
            href="/#shop"
            className="py-8 fs-ui-16 text-white/70 transition-colors hover:text-brand"
          >
            ← Back to shop
          </Link>
        </header>
        <main className="md:max-lg:mx-auto md:max-lg:max-w-[640px]">
          <Checkout />
        </main>
      </div>
    </ShopProvider>
  );
}
