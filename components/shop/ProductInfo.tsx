import { formatPrice, type Product } from "@/data/products";

export function ProductInfo({ product }: { product: Product }) {
  return (
    <div className="flex w-168 flex-col items-center gap-3 text-center leading-[1.5]">
      <div className="w-full">
        <h3 className="font-display fs-24 text-white">{product.name}</h3>
        <p className="fs-17 text-muted">{product.description}</p>
      </div>
      <p className="w-full fs-24 font-extrabold text-white">{formatPrice(product.price)}</p>
    </div>
  );
}
