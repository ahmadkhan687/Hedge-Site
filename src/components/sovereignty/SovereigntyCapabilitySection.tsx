import Link from "next/link";
import { FadeUp, WordReveal } from "@/components/ui/text-reveal";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

const linkFocus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A02C]";

export default function SovereigntyCapabilitySection() {
  return (
    <section className="px-5 py-16 sm:px-8 lg:px-[120px] lg:py-[140px]">
      <div className="mx-auto flex w-full max-w-[1488px] flex-col gap-12 lg:gap-20">
        <div className="flex max-w-[1140px] flex-col gap-8">
          <Link
            href="/about"
            className={`w-fit font-inter text-base font-extrabold uppercase text-[#C6A02C] no-underline underline-offset-4 transition-opacity hover:underline hover:opacity-70 ${linkFocus}`}
          >
            You own the data
          </Link>
          <WordReveal
            as="h2"
            className="font-eb-garamond text-[clamp(2rem,4vw,56px)] font-medium leading-[1.2] text-[#111]"
            segments={[
              {
                text: "Lasting capability matters. Knowledge transfer, control and long-term independence.",
              },
            ]}
          />
          <FadeUp
            as="p"
            className="max-w-[800px] font-inter text-lg font-normal leading-[1.6] text-[#6B665F] sm:text-[22px]"
            delay={0.2}
          >
            We help your team learn how to run and adapt its systems over time.
            Built to keep working after the project ends.
          </FadeUp>
        </div>

        <div className="w-full overflow-hidden">
          <MobileOptimizedImage
            src="/Sovereignity/sov2.webp"
            alt="Technical workstation with systems documentation and monitoring"
            width={1024}
            height={558}
            className="h-auto w-full object-contain"
            sizes="(max-width: 1488px) 100vw, 1488px"
          />
        </div>
      </div>
    </section>
  );
}
