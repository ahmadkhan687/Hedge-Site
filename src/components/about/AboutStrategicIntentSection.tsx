import { TrackedLink } from "@/components/analytics/TrackedLink";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

export default function AboutStrategicIntentSection() {
  return (
    <section className="relative overflow-hidden bg-[#121416]">
      <TrackedLink
        href="/request-access"
        event="request_access_click"
        eventParams={{ location: "about_strategic_intent" }}
        aria-label="Request a briefing"
        className="relative flex min-h-[400px] items-center justify-center px-5 py-20 text-inherit no-underline transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C6A02C] sm:px-8 lg:min-h-[501px] lg:px-[120px]"
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <MobileOptimizedImage
            mobileMaxWidth={960}
            src="/About/Artboard%203.webp"
            alt="Monochrome aerial map of a city street network"
            width={1740}
            height={501}
            className="h-full w-full object-contain opacity-40"
            sizes="(max-width: 1024px) 100vw, 1600px"
          />
        </div>

        <div className="relative z-10 flex max-w-[720px] flex-col items-center gap-6 text-center">
          <p className="font-inter text-sm font-medium uppercase text-[#C6A02C]">
            Strategic Intent
          </p>

          <h2 className="font-eb-garamond text-[clamp(2rem,5vw,64px)] font-bold italic leading-normal text-white">
            We build for the person who makes{" "}
            <span className="font-extrabold not-italic">the call.</span>
          </h2>

          <p className="font-inter text-lg font-normal leading-[1.6] text-[#F4F0EA]">
            We work with discretion, because organizations trust us with
            sensitive information.
          </p>
        </div>
      </TrackedLink>
    </section>
  );
}
