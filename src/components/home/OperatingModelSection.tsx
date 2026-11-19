import Image from "next/image";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import { FadeUp, WordReveal } from "@/components/ui/text-reveal";

const descriptionClasses =
  "font-inter text-sm leading-[1.5] text-[#333] sm:text-base";
const eyebrowClasses =
  "font-inter text-[10px] font-medium uppercase tracking-[0.04em] text-[#6B665F]";
const titleClasses =
  "font-eb-garamond text-[clamp(2.5rem,5vw,3.625rem)] font-normal leading-[1.03] text-[#111]";
const actionClasses =
  "inline-flex min-h-8 w-fit items-center gap-1 border border-[#111]/60 px-2 py-1 font-inter text-[9px] font-semibold uppercase text-[#111] transition-colors hover:bg-[#111] hover:text-[#F4F0EA]";

function CaseStudyLink({ location }: { location: string }) {
  return (
    <TrackedLink
      href="/request-access"
      event="request_access_click"
      eventParams={{ location }}
      className="inline-flex h-[41px] w-[240px] items-center gap-1 border border-[#111]/60 py-2 px-2 font-inter text-[16px] font-semibold uppercase text-[#111] transition-colors hover:bg-[#111] hover:text-[#F4F0EA]"
    >
      Read the case study
      <span aria-hidden="true">→</span>
    </TrackedLink>
  );
}

export default function OperatingModelSection() {
  return (
    <section
      id="operating-model"
      className="overflow-hidden bg-[#F4F0EA] py-10 sm:py-14 lg:py-16 mt-40"
    >
      <div className={HOME_CONTENT_SHELL}>
        <header className="max-w-[1180px] space-y-8 pb-8 sm:pb-10">
          <p className="font-inter text-[18px] font-medium uppercase tracking-[0.04em] text-[#6B665F]">What we deliver</p>
          <WordReveal
            as="h2"
            className="font-eb-garamond text-[72px] font-normal leading-[1.05] text-[#111]"
            segments={[{ text: "Different problems. Different answers." }]}
          />
          <p className="font-inter text-[26px] text-[#6B665F] font-medium leading-[125%] tracking-[0.04em]">
            Three ways to work with Hedge. Each begins with the problem and the
            outcomes that matter, not a preset product.
          </p>
        </header>

        <div className="border-t border-[#111]/15">
          <article className="mt-20 grid gap-7 py-7 sm:gap-9 sm:py-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:py-8">
            <div className="space-y-10">
              <FadeUp
                as="p"
                duration={0.65}
                snapDuration={0.3}
                className="font-inter text-[19px] font-medium uppercase tracking-[0.04em] text-[#6B665F]"
              >
                01 / AI Transformation Consultancy
              </FadeUp>
              <FadeUp as="div" delay={0.08} duration={0.65} snapDuration={0.3}>
                <h3 className="font-eb-garamond text-[100px] font-normal leading-[1.05] text-[#111]">
                  Rethink.
                </h3>
              </FadeUp>
              <FadeUp
                as="div"
                delay={0.16}
                duration={0.65}
                snapDuration={0.3}
                className="relative aspect-[62/21] w-full max-w-[620px] overflow-hidden shadow-[0px_4px_4px_0px_#00000040]"
              >
                <Image
                  src="/Home/rethink.jpg"
                  alt="A person considering possible routes across a drawn map"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(83.64deg, rgba(0, 0, 0, 0.2) 0%, rgba(45, 45, 45, 0.2) 67.59%, rgba(102, 102, 102, 0.2) 97.3%)",
                    mixBlendMode: "overlay",
                  }}
                  aria-hidden="true"
                />
              </FadeUp>
            </div>

            <div className="flex flex-col items-start gap-15 lg:pt-1">
              <p className="font-inter text-[26px] text-[#1E2124] font-normal leading-[125%] tracking-[0.04em]">
                We challenge the current approach and design a better way of
                working before technology becomes the answer. Sometimes the
                right solution needs no new technology at all.
              </p>
              <div className="space-y-5">
                <p className="font-inter text-[16px] font-medium uppercase tracking-[0.04em] text-[#6B665F]">You receive</p>
                <p className="font-inter text-[24px] text-[#1E2124] font-normal leading-[125%] tracking-[0.04em]">
                  A clear diagnosis, prioritised options, business case and
                  practical implementation roadmap.
                </p>
              </div>
              <CaseStudyLink location="home_rethink_case_study" />
            </div>
          </article>

          <article className="mt-20 grid gap-25 border-t border-[#111]/15 py-8 sm:gap-9 sm:py-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:py-8">
            <div className="mt-15 flex flex-col items-start gap-15 lg:pt-1">
              <p className="font-inter text-[26px] text-[#1E2124] font-normal leading-[125%] tracking-[0.04em]">
                We build intelligent systems that connect information, support
                decisions and automate routine work, shaped by the problem
                rather than a fixed product.
              </p>
              <div className="space-y-5">
                <p className="font-inter text-[16px] font-medium uppercase tracking-[0.04em] text-[#6B665F]">You receive</p>
                <p className="font-inter text-[24px] text-[#1E2124] font-normal leading-[125%] tracking-[0.04em]">
                  Working software, agreed integrations and a clear operating
                  handover.
                </p>
              </div>
              <CaseStudyLink location="home_build_case_study" />
            </div>

            <div className="mt-15 space-y-4 lg:pl-8">
              <FadeUp
                as="p"
                duration={0.65}
                snapDuration={0.3}
                className="font-inter text-[19px] font-medium uppercase tracking-[0.04em] text-[#6B665F]"
              >
                02 / AI Systems &amp; Automation
              </FadeUp>
              <FadeUp as="div" delay={0.08} duration={0.65} snapDuration={0.3}>
                <h3 className="font-eb-garamond text-[100px] font-normal leading-[1.05] text-[#111]">
                  Build.
                </h3>
              </FadeUp>
              <FadeUp
                as="div"
                delay={0.16}
                duration={0.65}
                snapDuration={0.3}
                className="relative aspect-[62/21] w-full max-w-[620px] overflow-hidden shadow-[0px_4px_4px_0px_#00000040]"
              >
                <Image
                  src="/Home/build.jpg"
                  alt="Connected components illustrating an intelligent system"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(263.36deg, rgba(0, 0, 0, 0.2) -1.28%, rgba(102, 102, 102, 0.2) 100%)",
                    mixBlendMode: "overlay",
                  }}
                  aria-hidden="true"
                />
              </FadeUp>
            </div>
          </article>

          <article className="mt-20 grid gap-25 border-t border-[#111]/15 py-7 sm:gap-9 sm:py-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:py-8">
            <div className="space-y-10">
              <FadeUp
                as="p"
                duration={0.65}
                snapDuration={0.3}
                className="mt-15 font-inter text-[19px] font-medium uppercase tracking-[0.04em] text-[#6B665F]"
              >
                03 / Intelligence &amp; Insight Services
              </FadeUp>
              <FadeUp as="div" delay={0.08} duration={0.65} snapDuration={0.3}>
                <h3 className="font-eb-garamond text-[100px] font-normal leading-[1.05] text-[#111]">
                  Run.
                </h3>
              </FadeUp>
              <FadeUp
                as="div"
                delay={0.16}
                duration={0.65}
                snapDuration={0.3}
                className="relative aspect-[62/21] w-full max-w-[620px] overflow-hidden"
              >
                <Image
                  src="/Home/run.jpg"
                  alt="Research notes beside a laptop displaying data"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </FadeUp>
            </div>

            <div className="mt-15 flex flex-col items-start gap-15 lg:pt-1">
              <p className="font-inter text-[26px] text-[#1E2124] font-normal leading-[125%] tracking-[0.04em]">
                We combine human expertise, data and AI to deliver strategic
                briefs, insight studies, performance analysis and ongoing
                intelligence services that support better decisions.
              </p>
              <div className="space-y-4">
                <p className="font-inter text-[16px] font-medium uppercase tracking-[0.04em] text-[#6B665F]">You receive</p>
                <p className="font-inter text-[24px] text-[#1E2124] font-normal leading-[125%] tracking-[0.04em]">
                  Research, situational assessments, action briefs, performance
                  reports and recommendations, as individual assignments or
                  managed services.
                </p>
              </div>
              <CaseStudyLink location="home_run_case_study" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
