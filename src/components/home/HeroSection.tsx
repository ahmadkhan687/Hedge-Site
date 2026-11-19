import HeroGlobe from "@/components/home/HeroGlobeLazy";
import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import { FadeIn, WordReveal } from "@/components/ui/text-reveal";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-[#F4F0EA] pb-10 pt-12 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-0 xl:pb-20 2xl:pb-10">
      <div
        className={`${HOME_CONTENT_SHELL} grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-8 xl:gap-10 2xl:grid-cols-[730px_auto] 2xl:gap-12`}
      >
        <div className="relative z-10 w-full max-w-[580px] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[850px]">
          <p className="mt-20 font-archivo-narrow text-xs font-semibold uppercase leading-normal text-[#6B665F] sm:text-sm lg:text-base">
            Human Ingenuity · Intelligence · Technology
          </p>

          <WordReveal
            as="h1"
            className="mt-3 font-eb-garamond text-[clamp(2.75rem,12vw,7.5rem)] font-normal leading-[0.9] text-[#111] sm:mt-5 lg:text-[clamp(2.25rem,4vw,3.5rem)] xl:text-[clamp(2.75rem,4.5vw,4.5rem)] 2xl:text-[clamp(4rem,6vw,7.5rem)]"
            segments={[{ text: "Systems for\nserious\noutcomes." }]}
          />

          <FadeIn
            as="p"
            className="mt-7 max-w-full font-inter text-[20px] font-normal leading-[155%] tracking-[0.01em] text-[#272521] sm:mt-[30px] lg:text-[20px] xl:text-[20px] 2xl:text-[20px]"
          >
            We start with the problem, not the technology. We combine human
            ingenuity, data and AI to rethink how work is done, build
            intelligent systems and help organisations make better decisions,
            increase productivity and deliver measurable gains.
          </FadeIn>
          <p className="mt-10 max-w-[620px] font-eb-garamond text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[120%] text-[#272521] sm:mt-[36px] lg:mt-12 lg:text-[2.25rem] xl:text-[2.5rem] 2xl:text-[2.5rem]">
            We call it Decision Intelligence.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/request-access"
              className="inline-flex h-[56px] w-full items-center justify-center border border-[#111] bg-[#111] px-6 font-inter text-sm font-extrabold uppercase tracking-[0.04em] text-[#F4F0EA] no-underline transition-opacity hover:opacity-80 sm:w-[342px]"
            >
              Talk to Hedge
            </a>
            <a
              href="/domains"
              className="inline-flex h-[56px] w-full items-center justify-center border border-[#111] bg-transparent px-6 font-inter text-sm font-extrabold uppercase tracking-[0.04em] text-[#111] no-underline transition-opacity hover:opacity-80 sm:w-[342px]"
            >
              See what we deliver
            </a>
          </div>
        </div>

        <div className="flex min-w-0 max-w-full flex-col items-center lg:items-center lg:justify-self-center">
          <div className="relative aspect-square w-[min(100%,clamp(300px,88vw,440px))] shrink-0 overflow-visible bg-[#F4F0EA] sm:w-[min(100%,clamp(340px,62vw,480px))] lg:ml-auto lg:w-[min(calc(100vw-620px),460px)] lg:overflow-hidden xl:w-[min(calc(100vw-760px),560px)] 2xl:w-[min(calc(100vw-980px),760px)]">
            <HeroGlobe />
          </div>
          <div className="mt-5 flex flex-col items-center text-center lg:mt-6">
            <h2 className="font-eb-garamond text-[clamp(2rem,2vw,3rem)] font-normal leading-none text-[#111]">
              Global AI Pulse
            </h2>
            <p className="mt-2 font-inter text-[15px] font-normal leading-[1.5] text-[#111]/75">
              Public conversations about AI as they unfold.
            </p>
            <p className="mt-3 font-inter text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#6B665F]">
              Live view · Drag to explore · Tap a pulse
            </p>
          </div>
        </div>
      </div>

      <div className={`${HOME_CONTENT_SHELL} mt-8 flex flex-col gap-6 lg:hidden`}>
        <div className="flex items-center gap-[5px]" aria-hidden="true">
          <span className="h-[10px] w-9 bg-[#E83387]" />
          <span className="h-[10px] w-9 bg-[#F08A22]" />
          <span className="h-[10px] w-9 bg-[#D7A92C]" />
          <span className="h-[10px] w-9 bg-[#23B6D2]" />
        </div>

        <p className="font-eb-garamond text-[clamp(1.25rem,5vw,1.75rem)] font-medium leading-[120%] text-[#111]">
          One platform brings information, trends and emerging risks into a
          single view, so your team can see what is changing and why.
        </p>
      </div>
    </section>
  );
}

