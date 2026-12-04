import { CanSlot } from "@/components/story/CanSlot";
import { SceneFrame } from "@/components/story/SceneFrame";
import { Button } from "@/components/ui/Button";
import { SocialShare } from "@/components/ui/SocialShare";

/** Screen 1 — Figma frame "Energy Drink 001" */
export function HeroScene() {
  return (
    <SceneFrame scene="hero">
      {/* Giant gradient "Nitro" behind the can. Mobile stretches it taller, so
          it shows around the can as it does on desktop. */}
      <h1 className="text-brand-gradient animate-rise absolute inset-x-0 top-187 text-center font-display fs-118 leading-[1.6] tracking-[-0.03em] whitespace-nowrap max-lg:scale-y-150 lg:-top-13 lg:right-auto lg:left-80 lg:text-left lg:fs-568.5">
        Nitro
      </h1>

      <CanSlot
        name="hero"
        rotate={90}
        label={-6.38}
        mobile={{ x: 80, y: 241, w: 230, h: 87.3 }}
        desktop={{ x: 512, y: 318, w: 896, h: 339.86 }}
      />

      <p className="animate-rise absolute top-450 left-24 w-342 text-center fs-13 leading-[1.5] uppercase [animation-delay:150ms] lg:top-892 lg:left-88 lg:w-464 lg:text-left lg:fs-ui-16 max-lg:landscape:-left-205 max-lg:landscape:w-800">
        Zero sugar, full charge. Nitro fuels athletes, gamers and night owls who never hit pause.
      </p>

      <div className="animate-rise absolute top-535 left-0 flex w-390 justify-center gap-16 [animation-delay:250ms] lg:top-898 lg:left-960 lg:w-auto lg:-translate-x-1/2 lg:gap-33">
        <Button href="#shop" variant="light">
          Buy Now
        </Button>
        <Button href="#about" variant="outline">
          More info
        </Button>
      </div>

      {/* Mobile: hint that the story continues below (no room on short screens) */}
      <div
        aria-hidden
        className="animate-rise absolute top-684 left-0 flex w-390 flex-col items-center gap-6 [animation-delay:500ms] lg:hidden [@media(max-height:600px)]:hidden"
      >
        <span className="fs-ui-11 tracking-[0.2em] text-white/60 uppercase">Scroll</span>
        <span className="relative h-28 w-1 overflow-hidden bg-white/20">
          <span className="animate-scroll-hint absolute inset-x-0 top-0 h-1/2 bg-brand" />
        </span>
      </div>

      <SocialShare className="animate-rise absolute top-615 left-0 flex w-390 justify-center [animation-delay:350ms] lg:top-894 lg:left-1569 lg:w-auto" />
    </SceneFrame>
  );
}
