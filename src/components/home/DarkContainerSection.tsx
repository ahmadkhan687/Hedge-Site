import Image from "next/image";
import Link from "next/link";
import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import { WordReveal } from "@/components/ui/text-reveal";

const bars = [
  { width: 65, color: "#E83387" },
  { width: 18, color: "#F08A22" },
  { width: 19, color: "#D7A92C" },
  { width: 19, color: "#19B8B7" },
  { width: 18, color: "#23B6D2" },
];

const linkFocus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A02C]";

function VarroImage({
  className,
  sizes,
  priority = false,
}: {
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden border border-white/20 ${className ?? ""}`}
    >
      <div className="relative h-[clamp(140px,24vh,240px)] w-full sm:h-[clamp(160px,26vh,280px)] lg:h-[clamp(200px,30vh,360px)] xl:h-auto xl:aspect-[6412/2424] xl:max-h-[min(40vh,480px)] 2xl:max-h-none">
        <Image
          src="/Home/home2.webp"
          alt="Aerial city view at dusk"
          fill
          className="object-cover object-center"
          sizes={sizes}
          unoptimized
          priority={priority}
        />
      </div>
    </div>
  );
}

export default function DarkContainerSection() {
  return (
    <section className="w-full overflow-hidden bg-[#121416] text-white">
      {/* —— Mobile layout —— */}
      <div className={`${HOME_CONTENT_SHELL} flex flex-col gap-6 pt-10 pb-12 lg:hidden`}>
        <div className="flex flex-col gap-3">
          <p className="font-eb-garamond text-base font-bold uppercase leading-normal text-[#E83387]">
            02 - THE PLATFORM
          </p>
          <div className="flex items-center gap-[5px]" aria-hidden="true">
            <span className="h-[10px] w-9 bg-[#E83387]" />
            <span className="h-[10px] w-9 bg-[#F08A22]" />
            <span className="h-[10px] w-9 bg-[#D7A92C]" />
            <span className="h-[10px] w-9 bg-[#23B6D2]" />
          </div>
        </div>

        <Link
          href="/varro"
          aria-label="Go to Varro"
          className={`-mx-5 block w-[calc(100%+2.5rem)] no-underline transition-opacity hover:opacity-90 sm:-mx-6 sm:w-[calc(100%+3rem)] ${linkFocus}`}
        >
          <VarroImage
            className="rounded-sm border-white/10"
            sizes="100vw"
            priority
          />
        </Link>

        <p className="font-eb-garamond text-base font-normal leading-[1.7] text-[#B8B8B8]">
          Varro brings together information from the sources you choose and
          presents it in one clear place.
        </p>

        <Link
          href="/varro"
          className={`inline-block font-eb-garamond text-[clamp(3.5rem,14vw,5rem)] font-bold leading-none tracking-[-2px] text-[#F4F0EA] no-underline transition-opacity hover:opacity-80 ${linkFocus}`}
        >
          VARRO
        </Link>

        <WordReveal
          as="p"
          className="font-inter text-sm font-extrabold uppercase leading-normal tracking-[0.04em] text-[#C6A02C]"
          segments={[
            { text: "A platform for making sense of " },
            { text: "complex information.", className: "italic" },
          ]}
        />

        <Link
          href="/varro"
          className="mt-2 flex min-h-[52px] w-full items-center justify-center border border-white bg-transparent font-inter text-sm font-extrabold uppercase leading-normal tracking-[0.04em] text-white no-underline transition-opacity hover:opacity-80"
        >
          Discover Varro
        </Link>
      </div>

      {/* —— Desktop layout —— */}
      <div
        className={`${HOME_CONTENT_SHELL} hidden flex-col gap-8 pb-[3.9rem] pt-[76px] lg:flex lg:gap-12`}
      >
        <div className="grid grid-cols-2 gap-14">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-4">
              <p className="font-eb-garamond text-xl font-bold uppercase leading-normal text-[#C6A02C]">
                02 - THE PLATFORM
              </p>
              <div className="flex items-center gap-[6px]" aria-hidden="true">
                {bars.map((bar) => (
                  <span
                    key={bar.color}
                    className="h-[9px] shrink-0"
                    style={{ width: bar.width, backgroundColor: bar.color }}
                  />
                ))}
              </div>
            </div>

            <Link
              href="/varro"
              className={`inline-block w-fit font-eb-garamond text-[clamp(2.75rem,10vw,7.875rem)] font-bold leading-[100%] tracking-[-3.5px] text-white no-underline transition-opacity hover:opacity-80 ${linkFocus}`}
            >
              VARRO
            </Link>

            <WordReveal
              as="p"
              className="font-eb-garamond text-[clamp(1.45rem,5vw,2.5rem)] font-medium leading-[1.28] text-[#FBFAF7]"
              segments={[
                { text: "A platform for making sense of " },
                {
                  text: "complex information.",
                  className: "font-semibold italic text-[#C6A02C]",
                },
              ]}
            />
          </div>

          <div className="flex flex-col items-start gap-10 pt-5">
            <div className="font-eb-garamond text-xl font-normal leading-[200%] text-white">
              <p>
                Varro connects information from your chosen sources, finds
                patterns and surfaces the findings that deserve a person&apos;s
                attention. It helps your team notice change sooner and spend
                more time on decisions and less on searching.
              </p>
            </div>

            <Link
              href="/varro"
              className="inline-flex min-h-[42px] items-center gap-3 rounded-sm bg-black/20 px-5 py-3 font-eb-garamond text-base font-normal leading-[14px] text-white transition-opacity hover:opacity-80"
            >
              Discover Varro <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <Link
          href="/varro"
          aria-label="Go to Varro"
          className={`block w-full no-underline transition-opacity hover:opacity-90 ${linkFocus}`}
        >
          <VarroImage sizes="(max-width: 1728px) calc(100vw - 140px), 1588px" />
        </Link>
      </div>
    </section>
  );
}
