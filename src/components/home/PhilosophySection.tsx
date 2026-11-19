import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";
import { WordReveal } from "@/components/ui/text-reveal";

const iconClasses =
  "flex h-[46px] w-[46px] p-2 shrink-0 items-center justify-center border border-[#333] bg-transparent rounded-[5px] text-[30px] font-medium leading-none text-[#111]";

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
        className="pointer-events-none object-cover object-center opacity-10 invert mix-blend-multiply"
        fetchPriority="low"
      />

      <div className={`${HOME_CONTENT_SHELL} relative z-10`}>
        <div className="w-full max-w-[1540px] space-y-15">
          <WordReveal
            as="h2"
            className="font-eb-garamond text-[clamp(3rem,6.25vw,106px)] font-normal leading-[103%] tracking-normal text-[#111]"
            segments={[{ text: "Intelligence is everywhere.\nJudgement is rare." }]}
          />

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

            <div className="flex items-center gap-[13px]" aria-hidden="true">
              <span className={iconClasses}><svg width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
              <mask id="stroke0_3169_2958" fill="white">
              <path d="M15.8777 9.68722L15.7164 0.00976562C7.08439 0.304469 0.158053 7.31807 0 15.983H9.84374C9.91288 12.6227 12.5537 9.89466 15.8794 9.68722H15.8777Z"/>
              </mask>
              <path d="M15.8777 9.68722L15.7164 0.00976562C7.08439 0.304469 0.158053 7.31807 0 15.983H9.84374C9.91288 12.6227 12.5537 9.89466 15.8794 9.68722H15.8777Z" stroke-width="1" stroke="black" mask="url(#stroke0_3169_2958)"/>
              <mask id="stroke1_3169_2958" fill="white">
              <path d="M23.0537 15.9831H32.8974C32.736 7.15519 25.5512 0.042806 16.6953 0L16.8567 9.6791C20.2581 9.80587 22.9845 12.5685 23.0553 15.9831H23.0537Z"/>
              </mask>
              <path d="M23.0537 15.9831H32.8974C32.736 7.15519 25.5512 0.042806 16.6953 0L16.8567 9.6791C20.2581 9.80587 22.9845 12.5685 23.0553 15.9831H23.0537Z" stroke-width="1" stroke="black" mask="url(#stroke1_3169_2958)"/>
              <mask id="stroke2_3169_2958" fill="white">
              <path d="M15.8777 26.6325L15.7164 16.9551C7.08439 17.2498 0.158053 24.2634 0 32.9283H9.84374C9.91288 29.568 12.5537 26.84 15.8794 26.6325H15.8777Z"/>
              </mask>
              <path d="M15.8777 26.6325L15.7164 16.9551C7.08439 17.2498 0.158053 24.2634 0 32.9283H9.84374C9.91288 29.568 12.5537 26.84 15.8794 26.6325H15.8777Z" stroke-width="1" stroke="black" mask="url(#stroke2_3169_2958)"/>
              <mask id="stroke3_3169_2958" fill="white">
              <path d="M23.0537 32.9284H32.8974C32.736 24.1005 25.5512 16.9881 16.6953 16.9453L16.8567 26.6244C20.2581 26.7512 22.9845 29.5138 23.0553 32.9284H23.0537Z"/>
              </mask>
              <path d="M23.0537 32.9284H32.8974C32.736 24.1005 25.5512 16.9881 16.6953 16.9453L16.8567 26.6244C20.2581 26.7512 22.9845 29.5138 23.0553 32.9284H23.0537Z" stroke-width="1" stroke="black" mask="url(#stroke3_3169_2958)"/>
              </svg>
              </span>
              <span className={iconClasses}><svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <mask id="stroke0_3169_2965" fill="white">
              <path d="M9.41732 0.0790264V0H0.00493895C0.00164618 0.141589 0 0.283178 0 0.424767C0 9.40744 7.19306 16.7092 16.1346 16.8853V7.11732C12.3956 6.9461 9.41732 3.86077 9.41732 0.0790264Z"/>
              </mask>
              <path d="M9.41732 0.0790264V0H0.00493895C0.00164618 0.141589 0 0.283178 0 0.424767C0 9.40744 7.19306 16.7092 16.1346 16.8853V7.11732C12.3956 6.9461 9.41732 3.86077 9.41732 0.0790264Z" stroke-width="1" stroke="black" mask="url(#stroke0_3169_2965)"/>
              <mask id="stroke1_3169_2965" fill="white">
              <path d="M33.2557 0.424767C33.2557 0.283178 33.254 0.141589 33.2507 0H23.8383V0.0790264C23.8383 3.86077 20.86 6.9461 17.1211 7.11732V16.8853C21.5383 16.7981 25.5275 14.9739 28.4334 12.0664C31.4134 9.08804 33.2557 4.97208 33.2557 0.424767Z"/>
              </mask>
              <path d="M33.2557 0.424767C33.2557 0.283178 33.254 0.141589 33.2507 0H23.8383V0.0790264C23.8383 3.86077 20.86 6.9461 17.1211 7.11732V16.8853C21.5383 16.7981 25.5275 14.9739 28.4334 12.0664C31.4134 9.08804 33.2557 4.97208 33.2557 0.424767Z" stroke-width="1" stroke="black" mask="url(#stroke1_3169_2965)"/>
              <mask id="stroke2_3169_2965" fill="white">
              <path d="M0.0351562 33.2561H9.41626C9.41626 29.4744 12.3946 26.3891 16.1335 26.2178V17.8789C11.7163 17.9662 7.72707 19.7904 4.8212 22.6979C2.07997 25.4375 0.301871 29.1402 0.0351562 33.2561Z"/>
              </mask>
              <path d="M0.0351562 33.2561H9.41626C9.41626 29.4744 12.3946 26.3891 16.1335 26.2178V17.8789C11.7163 17.9662 7.72707 19.7904 4.8212 22.6979C2.07997 25.4375 0.301871 29.1402 0.0351562 33.2561Z" stroke-width="1" stroke="black" mask="url(#stroke2_3169_2965)"/>
              <mask id="stroke3_3169_2965" fill="white">
              <path d="M17.1211 17.8789V26.2178C20.86 26.3891 23.8383 29.4744 23.8383 33.2561H33.2194C32.9527 29.1402 31.1746 25.4375 28.4334 22.6979C25.5275 19.7904 21.5383 17.9662 17.1211 17.8789Z"/>
              </mask>
              <path d="M17.1211 17.8789V26.2178C20.86 26.3891 23.8383 29.4744 23.8383 33.2561H33.2194C32.9527 29.1402 31.1746 25.4375 28.4334 22.6979C25.5275 19.7904 21.5383 17.9662 17.1211 17.8789Z" stroke-width="1" stroke="black" mask="url(#stroke3_3169_2965)"/>
              </svg>
              </span>
              <span className={iconClasses}><svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
<mask id="stroke0_3169_2972" fill="white">
<path d="M0 9.35283V0.0820312C8.60895 0.165997 15.6242 6.91124 16.1346 15.4132V16.9805H7.333C7.33465 16.9377 7.33465 16.8949 7.33465 16.8521C7.33465 12.7641 4.06657 9.44008 0 9.35283Z"/>
</mask>
<path d="M0 9.35283V0.0820312C8.60895 0.165997 15.6242 6.91124 16.1346 15.4132V16.9805H7.333C7.33465 16.9377 7.33465 16.8949 7.33465 16.8521C7.33465 12.7641 4.06657 9.44008 0 9.35283Z" stroke-width="2" stroke="black" mask="url(#stroke0_3169_2972)"/>
<mask id="stroke1_3169_2972" fill="white">
<path d="M17.4531 16.3223C17.4531 7.47788 24.4815 0.278239 33.2584 0V9.28067C29.3614 9.55068 26.2843 12.7974 26.2843 16.7635C26.2843 16.8359 26.286 16.9067 26.2876 16.9792H17.4679C17.4581 16.7618 17.4531 16.5429 17.4531 16.3223Z"/>
</mask>
<path d="M17.4531 16.3223C17.4531 7.47788 24.4815 0.278239 33.2584 0V9.28067C29.3614 9.55068 26.2843 12.7974 26.2843 16.7635C26.2843 16.8359 26.286 16.9067 26.2876 16.9792H17.4679C17.4581 16.7618 17.4531 16.5429 17.4531 16.3223Z" stroke-width="2" stroke="black" mask="url(#stroke1_3169_2972)"/>
<mask id="stroke2_3169_2972" fill="white">
<path d="M15.6933 33.2574H6.86213C6.42419 29.7456 3.55948 26.9879 0 26.7163V18.3164C8.29119 18.6029 15.0101 25.0715 15.6933 33.2574Z"/>
</mask>
<path d="M15.6933 33.2574H6.86213C6.42419 29.7456 3.55948 26.9879 0 26.7163V18.3164C8.2912 18.6029 15.0101 25.0715 15.6933 33.2574Z" stroke-width="2" stroke="black" mask="url(#stroke2_3169_2972)"/>
<mask id="stroke3_3169_2972" fill="white">
<path d="M33.2595 18.3613V26.7513C29.542 26.8468 26.4995 29.6457 26.022 33.2562H17.1875C17.9086 24.9732 24.8136 18.4601 33.2595 18.3613Z"/>
</mask>
<path d="M33.2595 18.3613V26.7513C29.542 26.8468 26.4995 29.6457 26.022 33.2562H17.1875C17.9086 24.9732 24.8136 18.4601 33.2595 18.3613Z" stroke-width="2" stroke="black" mask="url(#stroke3_3169_2972)"/>
</svg>
</span>
            </div>
          </div>

          <div className="min-w-0 space-y-8 lg:pt-2">
            <p className="font-inter text-[26px] font-normal leading-[148%] tracking-normal text-[#111]">
              Most organisations ask how data, technology and AI can help people do
              their existing work faster.
            </p>

            <WordReveal
              as="p"
              className="max-w-[760px] font-eb-garamond text-[58px] font-normal leading-[103%] tracking-normal text-[#111]"
              segments={[
                {
                  text: "At Hedge, we ask whether the work needs to be done that way in the first place.",
                },
              ]}
            />

            <p className="mt-[120px] text-left font-inter text-[26px] font-medium leading-[125%] tracking-normal text-[#111]">
              Question convention. Reimagine what&apos;s possible.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

