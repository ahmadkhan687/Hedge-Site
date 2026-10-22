import Link from "next/link";
import { FadeUp, WordReveal } from "@/components/ui/text-reveal";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

export default function VarroHeroSection() {
  return (
    <>
      {/* —— Mobile: chapter + image —— */}
      <section className="bg-[#F5F0E8] lg:hidden">
        <div className="flex flex-col px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
          <p className="font-schibsted-grotesk text-xs font-semibold uppercase leading-normal tracking-[0.06em] text-[#A38F75]">
            Chapter
          </p>

          <div className="mt-3 flex w-full flex-col items-center text-center">
            <WordReveal
              as="h1"
              className="font-eb-garamond text-[clamp(4.5rem,22vw,6.5rem)] font-normal leading-[0.85] tracking-normal text-[#2C2A26]"
              segments={[{ text: "Varro" }]}
            />

            <FadeUp
              as="p"
              className="mt-4 max-w-[360px] font-inter text-base font-normal leading-[1.5] text-[#4A4844]/80"
              delay={0.3}
            >
              A clearer view of a complicated information world.
            </FadeUp>
          </div>
        </div>

        <div className="h-8 w-full bg-[#F5F0E8]" aria-hidden="true" />
        <div className="h-px w-full bg-[#D9D7D2]" />

        <div className="w-full overflow-hidden">
          <MobileOptimizedImage
            mobileMaxWidth={2048}
            src="/Varro/varo1.webp"
            alt="Data centre infrastructure with global network overlay"
            width={6136}
            height={1820}
            className="h-auto w-full object-contain"
            priority
            sizes="(max-width: 1023px) 100vw, 0px"
          />
        </div>
      </section>

      {/* —— Desktop: intro —— */}
      <section className="hidden flex-col items-center bg-[#F5F0E8] px-20 pt-[140px] lg:flex lg:gap-[56px]">
        <div className="flex w-full max-w-[720px] flex-col items-center gap-4 text-center">
          <p className="font-schibsted-grotesk text-base font-semibold uppercase leading-normal text-[#A38F75]">
            Chapter
          </p>

          <WordReveal
            as="h1"
            className="font-eb-garamond text-[clamp(4.5rem,22vw,220px)] font-normal leading-[80%] tracking-normal text-[#2C2A26]"
            segments={[{ text: "Varro" }]}
          />

          <FadeUp
            as="p"
            className="font-inter text-[clamp(1.125rem,2.5vw,24px)] font-normal leading-normal text-[#4A4844]/80"
            delay={0.3}
          >
            A clearer view of a complicated information world.
          </FadeUp>
        </div>
      </section>

      {/* —— Mobile: mission + faculty box —— */}
      <section className="bg-[#F5F0E8] px-5 pb-10 pt-10 sm:px-8 lg:hidden">
        <div className="mx-auto flex w-full max-w-[900px] flex-col items-center gap-5 text-center">
          <p className="font-schibsted-grotesk text-[10px] font-semibold uppercase leading-normal tracking-[0.08em] text-[#A38F75]">
            Mission designation: Varro Collection
          </p>

          <WordReveal
            as="h2"
            className="w-full font-eb-garamond text-[clamp(1.5rem,6.5vw,2.75rem)] font-normal leading-[1.15] text-[#2C2A26] sm:whitespace-nowrap"
            segments={[{ text: "A clearer view of the information world." }]}
          />

          <FadeUp
            as="p"
            className="max-w-[420px] font-inter text-base font-normal leading-[1.5] text-[#4A4844]/80"
            delay={0.2}
          >
            Ongoing analysis. Earlier awareness.
          </FadeUp>

          <FadeUp
            as="p"
            className="max-w-[540px] font-inter text-sm font-normal leading-[1.6] text-[#4A4844]/75"
            delay={0.3}
          >
            Varro is a platform that brings together information from the
            sources you choose, looks for patterns across them and surfaces
            findings for your team to review.
            <br />
            People stay in charge of the conclusions.
          </FadeUp>

          <div className="mt-4 h-px w-16 bg-[#D9D7D2]" />
        </div>

        <Link
          href="/sovereignty"
          className="mx-auto mt-8 flex w-full max-w-[900px] flex-col gap-3 border border-[#2C2A26] p-5 text-inherit no-underline transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A02C]"
        >
          <p className="font-eb-garamond text-sm font-bold uppercase leading-normal text-[#2C2A26]">
            Faculty
          </p>
          <div className="h-px w-8 bg-[#2C2A26]/25" />
          <p className="font-eb-garamond text-base font-normal leading-[1.35] text-[#4A4844]">
            Technology you can control
          </p>
        </Link>
      </section>

      {/* —— Desktop: mission copy —— */}
      <section className="hidden flex-col items-center bg-[#F5F0E8] pb-[19px] pt-[53px] lg:flex lg:gap-16 lg:px-20">
        <div className="flex w-full max-w-[1568px] flex-col items-center gap-[62px]">
          <div className="w-full overflow-hidden rounded-xl">
            <MobileOptimizedImage
              mobileMaxWidth={2048}
              src="/Varro/varo1.webp"
              alt="Data centre infrastructure with global network overlay"
              width={6136}
              height={1820}
              className="h-auto w-full object-contain"
              priority
              sizes="(max-width: 1568px) 100vw, 1568px"
            />
          </div>

          <div className="flex w-full max-w-[1200px] flex-col items-center gap-[28px] text-center">
            <p className="font-schibsted-grotesk text-xs font-semibold uppercase leading-normal tracking-[0.04em] text-[#A38F75]">
              Mission designation: Varro Collection
            </p>

            <WordReveal
              as="h2"
              className="w-full font-eb-garamond text-[clamp(2rem,4.5vw,64px)] font-normal leading-[1.15] text-[#2C2A26] lg:whitespace-nowrap"
              segments={[{ text: "A clearer view of the information world." }]}
            />

            <FadeUp
              as="p"
              className="max-w-[400px] font-inter text-xl font-normal leading-normal text-[#4A4844]/80"
              delay={0.2}
            >
              Ongoing analysis. Earlier awareness.
            </FadeUp>

            <FadeUp
              as="p"
              className="max-w-[720px] font-inter text-base font-normal leading-[1.6] text-[#4A4844]/75"
              delay={0.3}
            >
              Varro is a platform that brings together information from the
              sources you choose, looks for patterns across them and surfaces
              findings for your team to review.
              <br />
              People stay in charge of the conclusions.
            </FadeUp>
          </div>
        </div>

        <div className="mt-8 h-px w-full max-w-[405px] bg-[#D9D7D2]" />
      </section>
    </>
  );
}
