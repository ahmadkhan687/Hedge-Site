import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

const iconClasses =
  "flex h-7 w-7 items-center justify-center border border-[#111]/50 bg-transparent text-[10px] font-medium text-[#111]";

export default function PhilosophySection() {
  return (
    <section className="mt-50 relative w-full overflow-hidden bg-[#F4F0EA] py-10 sm:py-12 lg:py-16">
      <MobileOptimizedImage
        mobileMaxWidth={960}
        src="/Home/world-map.webp"
        alt=""
        fill
        aria-hidden="true"
        sizes="(max-width: 1024px) 100vw, 1200px"
        className="pointer-events-none object-cover object-center opacity-15 invert mix-blend-multiply"
        fetchPriority="low"
      />

      <div className={`${HOME_CONTENT_SHELL} relative z-10`}>
        <div className="w-full max-w-[1540px] space-y-15">
          <h2 className="font-eb-garamond text-[clamp(3rem,6.25vw,106px)] font-normal leading-[103%] tracking-normal text-[#111]">
            Intelligence is everywhere.
            <br />
            Judgement is rare.
          </h2>

          <p className="font-eb-garamond text-[clamp(1.25rem,2.4vw,2.5rem)] font-normal leading-[1.15] text-[#E83387]">
            We strengthen judgement when it matters most.
          </p>
        </div>

        <div className="my-50 h-px w-full bg-[#111]/35" />

        <div className="my-12 grid gap-8 lg:grid-cols-[0.9fr_1.8fr] lg:gap-12">
          <div className="min-w-0 space-y-5">
            <p className="font-inter text-[18px] font-medium uppercase leading-[125%] tracking-normal text-[#6B665F]">
              Our philosophy
            </p>

            <p className="font-eb-garamond text-[32px] font-normal leading-[103%] tracking-normal text-[#111]">
              Human Ingenuity.
            </p>

            <div className="flex items-center gap-3" aria-hidden="true">
              <span className={iconClasses}>✦</span>
              <span className={iconClasses}>◌</span>
              <span className={iconClasses}>✧</span>
              <span className={iconClasses}>◎</span>
            </div>
          </div>

          <div className="min-w-0 space-y-8 lg:pt-2">
            <p className="font-inter text-[26px] font-normal leading-[148%] tracking-normal text-[#111]">
              Most organisations ask how data, technology and AI can help people do
              their existing work faster.
            </p>

            <p className="max-w-[760px] font-eb-garamond text-[58px] font-normal leading-[103%] tracking-normal text-[#111]">
              At Hedge, we ask whether the work needs to be done that way in the
              first place.
            </p>

            <p className="mt-[120px] text-left font-inter text-[26px] font-medium leading-[125%] tracking-normal text-[#111]">
              Question convention. Reimagine what&apos;s possible.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
