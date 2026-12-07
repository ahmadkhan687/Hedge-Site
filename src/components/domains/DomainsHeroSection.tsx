import { CharReveal, FadeUp } from "@/components/ui/text-reveal";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

export default function DomainsHeroSection() {
  return (
    <section
      id="domains-hero"
      className="relative flex items-center justify-center overflow-hidden px-5 py-24 sm:px-8 lg:px-[120px] lg:py-[160px] scroll-mt-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <MobileOptimizedImage
          mobileMaxWidth={960}
          src="/Domains/Hero.webp"
          alt="World map with highlighted locations across multiple continents"
          fill
          className="object-cover object-bottom opacity-60"
          sizes="(max-width: 1024px) 100vw, 1600px"
          loading="eager"
          fetchPriority="low"
        />
      </div>

      <div className="relative z-10 flex w-full max-w-[1200px] flex-col items-center gap-8 text-center">
        <p className="font-barlow-condensed text-[24px] font-extrabold uppercase leading-normal text-[#C6A02C]">
          Focus areas
        </p>

        <CharReveal
          as="h1"
          blur
          className="mobile-static-reveal w-full font-eb-garamond text-[clamp(2.75rem,8vw,120px)] font-medium leading-[0.9] text-[#111]"
          segments={[
            {
              text: "Three focus areas.",
              className: "inline-block whitespace-nowrap",
            },
            { text: "\nEvery Scale" },
          ]}
        />

        <FadeUp
          as="p"
          className="mobile-static-reveal max-w-[851px] font-inter text-lg font-normal leading-[1.6] text-[#6B665F] sm:text-[22px]"
          delay={0.3}
        >
          Helping organizations navigate an increasingly connected world with
          greater clarity and a broader perspective.
        </FadeUp>
      </div>
    </section>
  );
}
