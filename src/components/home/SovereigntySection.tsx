import Link from "next/link";
import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";
import { WordReveal } from "@/components/ui/text-reveal";

const desktopTiles = [
  { width: 19, color: "#E83387" },
  { width: 19, color: "#F08A22" },
  { width: 19, color: "#D7A92C" },
  { width: 43, color: "#19B8B7" },
  { width: 18, color: "#23B6D2" },
];

const linkFocus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A02C]";

export default function SovereigntySection() {
  return (
    <section className="w-full bg-[#121212] py-10 lg:bg-[#F4F0EA] lg:py-16">
      <div
        className={`${HOME_CONTENT_SHELL} flex flex-col gap-6 lg:gap-12`}
      >
        {/* —— Mobile layout —— */}
        <div className="flex flex-col gap-6 lg:hidden">
          <div className="flex flex-col gap-2">
            <p className="font-inter text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8A8A8A]">
              Independent Technology
            </p>
            <Link
              href="/sovereignty"
              className={`w-fit font-inter text-sm font-extrabold uppercase leading-normal text-[#E83387] no-underline transition-opacity hover:opacity-70 ${linkFocus}`}
            >
              04 - Sovereignty
            </Link>
            <div
              className="mt-1 flex items-center gap-[5px]"
              aria-hidden="true"
            >
              <span className="h-[10px] w-9 bg-[#E83387]" />
              <span className="h-[10px] w-9 bg-[#F08A22]" />
              <span className="h-[10px] w-9 bg-[#19B8B7]" />
              <span className="h-[10px] w-9 bg-[#23B6D2]" />
            </div>
          </div>

          <Link
            href="/sovereignty"
            aria-label="Go to Sovereignty"
            className={`block w-full overflow-hidden no-underline transition-opacity hover:opacity-90 ${linkFocus}`}
          >
            <MobileOptimizedImage
              src="/Home/Home5.webp"
              alt="Meeting room prepared for independent technology discussions"
              width={1376}
              height={768}
              className="h-auto w-full object-contain"
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 48px), 0px"
            />
          </Link>

          <WordReveal
            as="h2"
            className="font-eb-garamond text-[clamp(1.875rem,7vw,2.5rem)] font-medium leading-[1.1] text-white"
            segments={[
              { text: "Your technology should " },
              { text: "answer you.", className: "font-semibold italic" },
            ]}
          />

          <p className="font-inter text-sm font-normal leading-[170%] text-[#A0A0A0]">
            When you rely on someone else&apos;s systems and data, you also rely
            on their choices about what you see and how it is processed. We
            build technology around your requirements, so your brand has greater
            control over its information and its decisions.
          </p>

          <div className="flex items-center gap-6 pt-2">
            <p className="font-inter text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8A8A8A]">
              Independent Technology
            </p>
            <p className="font-inter text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8A8A8A]">
              Global Insight
            </p>
          </div>
        </div>

        {/* —— Desktop layout (unchanged structure) —— */}
        <div className="hidden flex-col gap-12 lg:flex">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <Link
                href="/sovereignty"
                className={`w-fit font-eb-garamond text-xl font-bold uppercase leading-normal text-[#D7A92C] no-underline transition-opacity hover:opacity-70 ${linkFocus}`}
              >
                04 - Sovereignty
              </Link>
              <div className="flex items-center gap-[6px]" aria-hidden="true">
                {desktopTiles.map((tile) => (
                  <span
                    key={`${tile.color}-${tile.width}`}
                    className="h-[9px] shrink-0"
                    style={{
                      width: tile.width,
                      backgroundColor: tile.color,
                    }}
                  />
                ))}
              </div>
            </div>

            <WordReveal
              as="h2"
              className="max-w-[1200px] font-eb-garamond text-[clamp(2rem,4.5vw,64px)] font-medium leading-[90%] text-[#111]"
              segments={[
                { text: "Your technology should " },
                {
                  text: "answer you.",
                  className: "font-semibold italic",
                },
              ]}
            />

            <p className="max-w-[1220px] font-inter text-[20px] font-normal leading-[160%] text-[#111]">
              When you rely on someone else&apos;s systems and data, you also
              rely on their choices about what you see and how it is processed.
              We build technology around your requirements, so your brand has
              greater control over its information and its decisions.
            </p>
          </div>

          <Link
            href="/sovereignty"
            aria-label="Go to Sovereignty"
            className={`relative block w-full overflow-hidden border-[3px] border-[#111] no-underline transition-opacity hover:opacity-90 ${linkFocus}`}
          >
            <MobileOptimizedImage
              src="/Home/Home5.webp"
              alt="Meeting room prepared for independent technology discussions"
              width={1376}
              height={768}
              className="h-auto w-full object-contain"
              sizes="(max-width: 1023px) 0px, (max-width: 1728px) calc(100vw - 140px), 1588px"
            />
            <div className="absolute inset-0 bg-black/25" />

            <div className="absolute inset-x-0 bottom-0">
              <div
                className="h-16 w-full"
                style={{
                  backgroundImage:
                    "linear-gradient(177deg, rgba(0, 0, 0, 0) 25%, rgba(17, 17, 17, 0.8) 75%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-6 py-6">
                <span className="h-4 w-1 shrink-0 bg-[#E83387]" />
                <p className="font-inter text-base font-extrabold uppercase leading-normal text-[#FBFAF7]">
                  Independent Technology
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
