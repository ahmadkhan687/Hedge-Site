import { WordReveal } from "@/components/ui/text-reveal";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

export default function VarroCtaSection() {
  return (
    <section className="relative overflow-hidden">
      <MobileOptimizedImage
        mobileMaxWidth={1280}
        src="/Varro/before footer.webp"
        alt="World map showing connected locations across continents"
        width={1400}
        height={760}
        className="h-auto w-full object-contain opacity-45"
        sizes="(max-width: 1024px) 100vw, 1600px"
      />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 px-5 py-24 text-center sm:px-8 lg:gap-10 lg:px-20">
        <WordReveal
          as="h2"
          className="max-w-[1100px] font-eb-garamond text-[clamp(1.75rem,4.2vw,52px)] font-normal leading-[1.2] text-[#111]"
          segments={[
            {
              text: "Varro identifies relevant findings, while\nyour team stays in control of every decision.",
            },
          ]}
        />

        <p className="font-schibsted-grotesk text-sm font-semibold uppercase leading-normal text-[#2C2A26]">
          Built to be handed over. On your terms.
        </p>
      </div>
    </section>
  );
}
