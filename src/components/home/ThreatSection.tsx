import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import { FadeUp, WordReveal } from "@/components/ui/text-reveal";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

export default function ThreatSection() {
  return (
    <section id="threat" className="relative overflow-hidden bg-[#F4F0EA]">
      <MobileOptimizedImage
        mobileMaxWidth={960}
        src="/Home/world-map.webp"
        alt=""
        fill
        aria-hidden="true"
        sizes="(max-width: 1024px) 100vw, 1200px"
        className="pointer-events-none hidden object-cover object-center opacity-20 invert mix-blend-multiply lg:block"
        fetchPriority="low"
      />

      <div
        className={`${HOME_CONTENT_SHELL} relative z-10 flex flex-col items-start gap-5 py-10 sm:gap-8 sm:py-14 lg:gap-12 lg:py-[100px]`}
      >
        <div className="flex flex-col gap-3">
          <p className="font-eb-garamond text-base font-bold uppercase leading-normal text-[#E83387] sm:text-lg lg:text-xl">
            01 - THE SHIFT
          </p>

          <div className="flex items-center gap-[5px] lg:hidden" aria-hidden="true">
            <span className="h-[10px] w-9 bg-[#E83387]" />
            <span className="h-[10px] w-9 bg-[#F08A22]" />
            <span className="h-[10px] w-9 bg-[#D7A92C]" />
            <span className="h-[10px] w-9 bg-[#23B6D2]" />
          </div>
        </div>

        <WordReveal
          as="h2"
          className="font-eb-garamond text-[clamp(1.875rem,7.5vw,64px)] font-medium leading-[1.28] text-[#111111]"
          segments={[
            { text: "Artificial Intelligence is changing what people " },
            {
              text: "see, believe and share.",
              className:
                "italic lg:not-italic lg:bg-[#C6A02C] lg:px-2 lg:py-1 lg:leading-[1.28] lg:text-[#F3F1EA]",
            },
          ]}
        />

        <FadeUp
          as="p"
          className="max-w-[720px] font-eb-garamond text-base font-normal leading-[160%] text-[#111] lg:font-inter lg:text-xl lg:text-[#6B665F]"
        >
          AI can now produce and spread content faster than most teams can check
          it. Faces, voices and documents can be convincingly imitated, and false
          claims can appear in many places at once. We built Varro to help your
          team understand what is happening and decide what needs attention.
        </FadeUp>

        <FadeUp
          as="p"
          className="hidden font-eb-garamond text-[clamp(1.375rem,3vw,28.488px)] font-medium leading-[0.9] text-[#111111] lg:block"
          delay={0.15}
        >
          So we built the means to{" "}
          <span className="italic">make sense of it.</span>
        </FadeUp>
      </div>
    </section>
  );
}
