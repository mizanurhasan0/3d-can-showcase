import Image from "next/image";
import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { boxClasses, boxVars, u } from "@/lib/units";
import { ProductInfo } from "./ProductInfo";
import { canImageBox, SHELF_PLACES } from "./shelf-layout";

type ShelfItemProps = {
  product: Product;
  /** Place on the shelf: 0 = middle, -1 / 1 = next to it, -2 / 2 = edges */
  offset: number;
  /** While the shelf slides, the middle picture is shown instead of the flying can */
  moving: boolean;
  /** Desktop layout? (edge cans are off screen on mobile) */
  isDesktop: boolean;
  onSelect: () => void;
};

/**
 * One flavour on the shelf: floor shadow, can picture and name/price.
 *
 * Each part is placed for its current shelf place. When the place changes,
 * <Shelf> animates every part from where it was to where it is now
 * (the `data-flip` elements), so the cans slide sideways like a carousel.
 */
export function ShelfItem({ product, offset, moving, isDesktop, onSelect }: ShelfItemProps) {
  const place = SHELF_PLACES[offset];
  const isMiddle = offset === 0;
  const hiddenOnMobile = !place.onMobile && "max-lg:pointer-events-none max-lg:opacity-0";
  // Keyboard and screen readers skip cans that are not on screen
  const offScreen = !place.onMobile && !isDesktop;

  return (
    <>
      {/* Floor shadow (the middle can stands on the glow instead) */}
      <div
        data-flip={`${product.id}:floor`}
        className={cn(boxClasses(false), isMiddle && "opacity-0")}
        style={boxVars(null, place.floor)}
      >
        <Image src="/images/shop/floor-lg.svg" alt="" fill unoptimized />
      </div>

      {/* Can picture */}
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
        {/* Hidden in the middle at rest: the 3D flying can stands there */}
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
            // Off screen at load: let the flying can and the scripts go first
            fetchPriority="low"
            className={cn(
              "object-contain transition-transform duration-500",
              !isMiddle && "group-hover:-translate-y-[3%]",
            )}
          />
        </span>
      </button>

      {/* Name, description and price */}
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
