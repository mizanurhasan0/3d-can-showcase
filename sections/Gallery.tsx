import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { galleryItems } from "@/data/gallery";

export function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="page-container scroll-mt-92 pb-60 lg:scroll-mt-12 lg:pt-120 lg:pb-100"
    >
      <SectionHeading id="gallery-title" title="Gallery">
        Behind the can: the athletes, the art and the flavours that keep you going.
      </SectionHeading>
      <GalleryGrid items={galleryItems} />
    </section>
  );
}
