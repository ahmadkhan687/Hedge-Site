import { TrackedLink } from "@/components/analytics/TrackedLink";
import OperatingModelColorBars from "@/components/home/OperatingModelColorBars";
import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

export default function OperatingModelSection() {
  return (
    <section
      id="operating-model"
      className="overflow-hidden bg-[#F4F0EA] pb-6 sm:pb-8 lg:pb-8 xl:pb-12"
    >
      <div className={HOME_CONTENT_SHELL}>
        <div className="hidden border-t-[4.14px] border-[#111] pt-6 lg:block lg:pt-8 xl:pt-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="font-inter text-sm font-extrabold uppercase leading-normal text-[#E83387] sm:text-base">
              Our Framework
            </p>
            <OperatingModelColorBars />
          </div>

          <p className="mt-4 max-w-full font-eb-garamond text-[clamp(1.1rem,2.4vw,2.07rem)] font-medium leading-[120%] text-[#111111] sm:mt-5 xl:mt-8">
            One platform brings information, trends and emerging risks into a
            single view, so your team can see what is changing and why.
          </p>
        </div>

        <div className="relative -mx-5 mt-0 w-[calc(100%+2.5rem)] overflow-hidden border border-[#111] bg-[#F4F0EA] sm:-mx-8 sm:w-[calc(100%+4rem)] lg:mx-0 lg:mt-5 lg:w-full xl:mt-8 2xl:mt-10">
          <div className="relative h-[clamp(160px,28vh,280px)] w-full lg:h-[clamp(200px,32vh,360px)] xl:h-auto xl:aspect-[6172/3112] xl:max-h-[min(42vh,520px)] 2xl:max-h-none">
            <MobileOptimizedImage
              mobileMaxWidth={2048}
              src="/Home/home1.webp"
              alt="Aerial view of a coastal port and city"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, (max-width: 1728px) calc(100vw - 140px), 1588px"
            />
          </div>
        </div>

        <div className="mt-4 flex w-full justify-start sm:mt-5 sm:justify-end lg:mt-6 xl:mt-10">
          <TrackedLink
            href="/request-access"
            event="request_access_click"
            eventParams={{ location: "home_operating_model" }}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#111] bg-transparent px-4 py-3 font-inter text-xs font-extrabold uppercase leading-normal text-[#111] transition-opacity hover:opacity-80 sm:w-auto sm:justify-end sm:px-4 sm:pr-[8px] sm:pb-[10px] sm:pt-3 sm:text-sm lg:text-base"
          >
            Request a Briefing
            <svg
              width={12}
              height={12}
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M2.4996 6H9.5004M6 9.5004L9.5004 6L6 2.4996"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </svg>
          </TrackedLink>
        </div>
      </div>

      <div className="flex flex-col lg:hidden">
        <div className="h-6 w-full bg-[#F4F0EA]" aria-hidden="true" />
        <div className="h-px w-full bg-[#111]" />
      </div>
    </section>
  );
}
