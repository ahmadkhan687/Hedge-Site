import LoopingBackgroundVideo from "@/components/ui/LoopingBackgroundVideo";
import { CharReveal, FadeUp } from "@/components/ui/text-reveal";

export default function SovereigntyHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F4F0EA]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <LoopingBackgroundVideo
          src="/Sovereignity/sovereignty-hero-optimized.mp4"
          className="h-full w-full object-cover object-top opacity-[0.42] mix-blend-color-burn"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[600px] w-full max-w-[1488px] flex-col gap-6 px-5 pb-16 pt-12 sm:px-8 lg:min-h-[900px] lg:px-[120px] lg:pb-24 lg:pt-24">
        <FadeUp
          as="p"
          className="font-inter text-base font-extrabold uppercase text-[#C6A02C]"
        >
          Own it. On your terms.
        </FadeUp>

        <div className="flex max-w-[641px] flex-col gap-6">
          <CharReveal
            as="h1"
            blur
            className="font-eb-garamond text-[clamp(3rem,8vw,96px)] font-medium leading-[1.1] text-[#111]"
            segments={[{ text: "See. Judge. Own." }]}
          />

          <FadeUp
            as="p"
            className="font-inter text-base font-normal uppercase text-[#111]/80"
            delay={0.2}
          >
            Independent capability · Est. 2024
          </FadeUp>

          <FadeUp
            as="p"
            className="font-inter text-base font-normal leading-[1.6] text-[#111]/70"
            delay={0.3}
          >
            Turning complex challenges into clear opportunities. We build
            reliable technology that helps organizations adapt, make informed
            decisions and move forward with confidence.
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
