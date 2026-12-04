"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/cn";
import { Lightbox } from "./Lightbox";

const tileSize: Record<GalleryItem["size"], string> = {
  big: "col-span-2 row-span-2",
  wide: "col-span-2",
  tall: "row-span-2",
  single: "",
};

/** Image grid; a click opens the picture large in the lightbox. */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-flow-dense auto-rows-[calc(var(--spacing)*170)] grid-cols-2 gap-12 lg:auto-rows-[calc(var(--spacing)*360)] lg:grid-cols-4 lg:gap-24">
        {items.map((item, index) => (
          <li key={item.id} className={cn("reveal", tileSize[item.size])}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open image: ${item.caption}`}
              className="group relative block size-full overflow-hidden rounded-[calc(var(--spacing)*24)] bg-tile lg:rounded-[calc(var(--spacing)*40)]"
              style={
                item.glow
                  ? {
                      backgroundImage: `radial-gradient(circle at 50% 60%, ${item.glow}40, transparent 65%)`,
                    }
                  : undefined
              }
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={cn(
                  "transition-transform duration-700 group-hover:scale-105",
                  item.kind === "photo" ? "object-cover" : "object-contain p-[8%]",
                )}
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-16 text-left fs-14 uppercase lg:translate-y-full lg:p-24 lg:fs-16 lg:transition-transform lg:duration-500 lg:group-hover:translate-y-0">
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox items={items} index={openIndex} onIndexChange={setOpenIndex} />
    </>
  );
}
