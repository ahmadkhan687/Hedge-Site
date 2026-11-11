import { CharReveal, FadeUp } from "@/components/ui/text-reveal";

export default function AboutHeroSection() {
  return (
    <section className="flex flex-col items-center gap-10 px-5 pb-16 pt-24 text-center sm:px-8 lg:px-[80px] lg:pb-20 lg:pt-[120px] xl:px-[120px]">
      <div className="flex w-full max-w-[1488px] flex-col items-center gap-6">
        <FadeUp
          as="p"
          className="mobile-static-reveal font-inter text-sm font-medium uppercase text-[#C6A02C]"
        >
          About
        </FadeUp>

        <CharReveal
          as="h1"
          blur
          className="mobile-static-reveal w-full max-w-[1488px] font-eb-garamond text-[clamp(1.75rem,4.2vw,72px)] font-medium leading-[1.15] text-[#111] lg:whitespace-nowrap"
          segments={[
            {
              text: "Built to Perform. Designed to Endure.",
            },
          ]}
        />
      </div>

      <FadeUp
        as="p"
        className="mobile-static-reveal w-full max-w-[960px] font-inter text-lg font-normal leading-[1.7] text-[#111]/70"
        delay={0.35}
      >
        The Hedge Collective develops advanced technology solutions for
        businesses and organizations navigating a rapidly evolving digital
        landscape. We focus on practical innovation, data privacy and reliable
        infrastructure, creating adaptable tools that support everyday
        operationss, simplify complexity and deliver lasting value.
      </FadeUp>
    </section>
  );
}
