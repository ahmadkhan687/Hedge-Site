import Image from "next/image";
import Link from "next/link";
import VarroMissionScreen from "@/components/varro/VarroMissionScreen";
import { SlideInLeft, WordReveal } from "@/components/ui/text-reveal";

const metrics = [
  {
    label: "Reports",
    title: "Structured findings",
    body: "Clear, structured reports for your team to review, with source references where available.",
  },
  {
    label: "Access",
    title: "Authorised users",
    body: "Access is limited to authorised users, with controls set around how your team works.",
  },
];

export default function VarroEditorialSection() {
  return (
    <section
      id="varro-capability"
      className="scroll-mt-24 bg-[#F5F0E8] px-5 pb-12 pt-8 sm:px-8 lg:px-20 lg:pb-16 lg:pt-12"
    >
      <div className="mx-auto flex w-full max-w-[1568px] flex-col gap-12 lg:gap-24">
        <div className="flex flex-col gap-6 lg:hidden">
          <div className="-mx-5 w-[calc(100%+2.5rem)]">
            <Image
              src="/Varro/VARRO3.webp"
              alt="Daily verdict briefing with courtroom gavel"
              width={1024}
              height={682}
              className="block h-auto w-full object-contain"
              sizes="(max-width: 1023px) 100vw, 0px"
            />
          </div>

          <SlideInLeft as="div">
            <h2 className="font-eb-garamond text-[clamp(1.75rem,7vw,2.25rem)] font-normal uppercase leading-[1.15] text-[#2C2A26]">
              Not a report. A standing capability.
            </h2>
          </SlideInLeft>

          <p className="font-inter text-base font-normal leading-[1.7] text-[#6B665F]">
            Varro brings information from the sources you choose into one clear
            place. Your people review the findings and stay in charge of the
            conclusions.
          </p>

          <div className="flex flex-col gap-2">
            <p className="font-schibsted-grotesk text-xs font-semibold uppercase leading-normal text-[#A38F75]">
              Reports
            </p>
            <div className="h-px w-full bg-[#D9D7D2]" />
            <p className="pt-1 font-schibsted-grotesk text-sm font-semibold uppercase leading-normal text-[#2C2A26]">
              Structured findings
            </p>
            <p className="font-inter text-base font-normal leading-[1.5] text-[#8C8A85]">
              Clear, structured reports for your team to review, with source
              references where available.
            </p>
          </div>

          <blockquote className="border border-[#D9D7D2] p-6 font-eb-garamond text-xl font-normal italic leading-[1.4] text-[#A38F75]">
            &ldquo;Varro identifies relevant findings, while your team stays in
            control of every decision.&rdquo;
          </blockquote>
        </div>

        <div className="hidden grid-cols-2 items-start gap-12 lg:grid">
          <div className="w-full overflow-hidden">
            <Image
              src="/Varro/VARRO3.webp"
              alt="Daily verdict briefing with courtroom gavel"
              width={1024}
              height={682}
              className="h-auto w-full object-contain"
              sizes="733px"
            />
          </div>

          <div className="flex flex-col gap-12">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-5">
                <p className="font-schibsted-grotesk text-xs font-semibold uppercase leading-normal text-[#A38F75]">
                  {metric.label}
                </p>
                <div className="h-px w-full bg-[#D9D7D2]" />
                <div className="flex flex-col gap-3">
                  <p className="font-schibsted-grotesk text-sm font-semibold leading-normal text-[#2C2A26]">
                    {metric.title}
                  </p>
                  <p className="font-inter text-base font-normal leading-[1.5] text-[#8C8A85]">
                    {metric.body}
                  </p>
                </div>
              </div>
            ))}

            <blockquote className="border border-[#D9D7D2] p-8 font-eb-garamond text-2xl font-normal leading-normal text-[#A38F75]">
              &ldquo;Varro identifies relevant findings, while your team stays
              in control of every decision.&rdquo;
            </blockquote>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_3fr] lg:gap-x-20">
          <div className="flex flex-col">
            <SlideInLeft as="div" className="hidden lg:block">
              <h2 className="font-eb-garamond text-[clamp(1.75rem,4vw,40px)] font-normal uppercase leading-[1.15] text-[#2C2A26]">
                Not a report. A standing capability.
              </h2>
            </SlideInLeft>

            <p className="mt-0 hidden max-w-[480px] font-inter text-[17px] font-normal leading-[1.8] text-[#4A4844] lg:mt-10 lg:block">
              Every output surfaces in one place for your team to review.
              Findings come with source references where available. Access is
              limited to authorised users, with controls set around how your
              team works.
            </p>

            <div className="mt-4 flex flex-col gap-4 lg:pt-20">
              <p className="font-eb-garamond text-sm font-normal uppercase tracking-[3px] text-[#BF610A]">
                01 . Daily findings
              </p>
              <WordReveal
                as="p"
                className="font-eb-garamond text-[clamp(2.5rem,8vw,80px)] font-normal italic leading-[1.1] tracking-[-1px] text-[#151518]"
                segments={[{ text: "A clearer view." }]}
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:pt-[100px]">
            <Link
              href="/domains#domains-threat-synthetic"
              aria-label="Go to Synthetic Media and Brand Trust on Domains"
              className="block text-inherit no-underline transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A02C]"
            >
              <VarroMissionScreen className="min-h-[420px] shadow-[0_20px_50px_rgba(0,0,0,0.12)] lg:min-h-[480px]" />
            </Link>
            <p className="hidden self-end text-right font-archivo-narrow text-xs font-normal uppercase leading-relaxed tracking-[1.8px] text-[#73706E] lg:block sm:text-sm">
              Illustrative scenario. Real briefs carry no client mark
              <br />
              and name no source.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
