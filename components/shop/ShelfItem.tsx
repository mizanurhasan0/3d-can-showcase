import Image from "next/image";
import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { boxClasses, boxVars, u } from "@/lib/units";
import { ProductInfo } from "./ProductInfo";
import { canImageBox, SHELF_PLACES } from "./shelf-layout";

type ShelfItemProps = {
  product: Product;
  /* 0 is middle, -2/2 are the edges */
  offset: number;
  moving: boolean;
  isDesktop: boolean;
  onSelect: () => void;
};

export function ShelfItem({ product, offset, moving, isDesktop, onSelect }: ShelfItemProps) {
  const place = SHELF_PLACES[offset];
  const isMiddle = offset === 0;
  const hiddenOnMobile = !place.onMobile && "max-lg:pointer-events-none max-lg:opacity-0";
  // hide offscreen cans from keyboard / screen readers
  const offScreen = !place.onMobile && !isDesktop;

  return (
    <>
      <div
        data-flip={`${product.id}:floor`}
        className={cn(boxClasses(false), isMiddle && "opacity-0")}
        style={boxVars(null, place.floor)}
      >
        <Image src="/images/shop/floor-lg.svg" alt="" fill unoptimized />
      </div>

      <button
        type="button"
        data-flip={`${product.id}:can`}
        onClick={isMiddle ? undefined : onSelect}
        aria-label={isMiddle ? `${product.name} (selected)` : `Show ${product.name}`}
        aria-current={isMiddle || undefined}
        tabIndex={isMiddle || offScreen ? -1 : 0}
        aria-hidden={offScreen || undefined}
        className={cn(
          boxClasses(true),
          "group origin-top-left",
          isMiddle ? "cursor-default" : "cursor-pointer",
          hiddenOnMobile,
        )}
        style={boxVars(canImageBox(place.can.mobile), canImageBox(place.can.desktop))}
      >
        {/* 3d can sits here when idle */}
        <span
          className={cn(
            "absolute inset-0 block transition-opacity duration-300",
            isMiddle && !moving && "opacity-0",
          )}
        >
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 20vw, 40vw"
            fetchPriority="low"
            className={cn(
              "object-contain transition-transform duration-500",
              !isMiddle && "group-hover:-translate-y-[3%]",
            )}
          />
        </span>
      </button>

      <div
        data-flip={`${product.id}:info`}
        data-flip-move-only
        className={cn(
          "absolute top-(--my) left-(--mx) lg:top-(--y) lg:left-(--x)",
          !isMiddle && "max-lg:opacity-0",
        )}
        style={
          {
            "--mx": u(place.info.mobile.x),
            "--my": u(place.info.mobile.y),
            "--x": u(place.info.desktop.x),
            "--y": u(place.info.desktop.y),
          } as React.CSSProperties
        }
      >
        <ProductInfo product={product} />
      </div>
    </>
  );
}
