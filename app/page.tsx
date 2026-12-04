import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CartButton } from "@/components/shop/CartButton";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { ShopProvider } from "@/components/shop/ShopProvider";
import { CanStory } from "@/components/story/CanStory";
import { AboutScene } from "@/sections/AboutScene";
import { Contact } from "@/sections/Contact";
import { Gallery } from "@/sections/Gallery";
import { HeroScene } from "@/sections/HeroScene";
import { ShopScene } from "@/sections/ShopScene";

export default function Home() {
  return (
    <ShopProvider>
      <SmoothScroll />
      <Navbar />
      <main>
        {/* Scroll story: Hero → About → Shop, with one flying can */}
        <CanStory>
          <HeroScene />
          <AboutScene />
          <ShopScene />
        </CanStory>
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <CartButton />
      <CartDrawer />
    </ShopProvider>
  );
}
