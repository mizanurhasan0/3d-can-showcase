import Image from "next/image";
import { formatPrice, getProduct } from "@/data/products";
import type { CartItem } from "@/lib/cart";

const qtyButton =
  "flex size-32 items-center justify-center border border-white/30 fs-16 transition-colors hover:border-brand hover:text-brand";

/** One cart row: picture, name, − / + and the line total. Used by the drawer and checkout. */
export function CartLine({
  item,
  setQuantity,
  loading,
}: {
  item: CartItem;
  setQuantity: (id: string, quantity: number) => void;
  /** "eager" where the picture is on screen at page load */
  loading?: "eager";
}) {
  const product = getProduct(item.id)!;
  return (
    <li className="flex items-center gap-12 py-16 sm:gap-16">
      <div className="relative h-90 w-40 shrink-0 sm:w-50">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="60px"
          loading={loading}
          className="object-contain"
        />
      </div>
      <div className="min-w-0 flex-1">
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
        <p className="fs-16 font-extrabold whitespace-nowrap">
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
}
