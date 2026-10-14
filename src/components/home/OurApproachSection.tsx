import Image from "next/image";
import Link from "next/link";
import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import { FadeUp, HoverShrink, WordReveal } from "@/components/ui/text-reveal";

const linkFocus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A02C]";

const approachItems = [
  {
    number: "01",
    title: "Insight Products",
    description:
      "We design and deliver tailored insight products, from research reports to structured decision-support frameworks, that help leaders act with clarity in complex environments.",
  },
  {
    number: "02",
    title: "Strategic Technology",
    description:
      "We combine AI-driven analysis, secure infrastructure and practical engineering into platforms built around your needs for control, privacy and independence.",
  },
  {
    number: "03",
    title: "Delivery at Scale",
    description:
      "From first scoping to launch, we manage complex projects with clear communication, careful coordination with your partners and a focus on lasting results.",
  },
];

const desktopTiles = [
  { width: 19, color: "#E83387" },
  { width: 62, color: "#F08A22" },
  { width: 19, color: "#D7A92C" },
  { width: 19, color: "#19B8B7" },
  { width: 18, color: "#23B6D2" },
];

export default function OurApproachSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F4F0EA] py-10 sm:py-12 lg:py-16">
      <Image
        src="/Home/world-map.webp"
        alt=""
        fill
        aria-hidden="true"
        sizes="(max-width: 1024px) 100vw, 1200px"
        className="pointer-events-none object-cover object-center opacity-20 invert mix-blend-multiply"
      />

      <div
        className={`${HOME_CONTENT_SHELL} relative z-10 grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12`}
      >
        {/* Header — always first */}
        <div className="min-w-0 space-y-3 lg:col-start-1 lg:row-start-1">
          <Link
            href="/sovereignty"
            className={`inline-block w-fit text-inherit no-underline transition-opacity hover:opacity-70 hover:outline hover:outline-2 hover:outline-offset-4 hover:outline-[#C6A02C] ${linkFocus}`}
          >
            <WordReveal
              as="h2"
              className="font-inter text-sm font-extrabold uppercase leading-none tracking-[0.04em] text-[#C6A02C] lg:font-eb-garamond lg:text-[clamp(2rem,5vw,62.341px)] lg:font-bold lg:tracking-normal"
              segments={[{ text: "Our Approach" }]}
            />
          </Link>

          {/* Mobile: 4 equal bars · Desktop: existing tile widths */}
          <div className="flex items-center gap-[5px] lg:hidden" aria-hidden="true">
            <span className="h-[10px] w-9 bg-[#E83387]" />
            <span className="h-[10px] w-9 bg-[#F08A22]" />
            <span className="h-[10px] w-9 bg-[#D7A92C]" />
            <span className="h-[10px] w-9 bg-[#23B6D2]" />
          </div>
          <div className="hidden items-center gap-[6px] lg:flex" aria-hidden="true">
            {desktopTiles.map((tile) => (
              <span
                key={`${tile.color}-${tile.width}`}
                className="h-[9px] shrink-0"
                style={{ width: tile.width, backgroundColor: tile.color }}
              />
            ))}
          </div>
        </div>

        {/* Image — second on mobile, right column on desktop (fills row height) */}
        <FadeUp
          as="div"
          y={36}
          amount={0.2}
          className="relative min-w-0 -mx-5 aspect-[1024/682] w-[calc(100%+2.5rem)] overflow-hidden border border-[#111] bg-[#111] sm:-mx-6 sm:w-[calc(100%+3rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:aspect-auto lg:h-full lg:min-h-[560px] lg:w-full"
        >
          <Link
            href="/sovereignty"
            aria-label="Go to Sovereignty"
            className={`absolute inset-0 block no-underline transition-opacity hover:opacity-90 ${linkFocus}`}
          >
            <Image
              src="/Home/HOME3-approach.webp"
              alt="Analysis results overlaid on an operations control room"
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, min(55vw, 900px)"
            />
          </Link>
        </FadeUp>

        {/* List — third on mobile, under header on desktop (not clickable) */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <div className="hidden h-1 w-full bg-[#111] lg:block" />

          {approachItems.map((item, index) => (
            <FadeUp
              key={item.title}
              as="div"
              y={28}
              amount={0.25}
              delay={index * 0.1}
              className={
                index < approachItems.length - 1
                  ? "border-b border-[#111]/15 lg:border-[#111]"
                  : ""
              }
            >
              <HoverShrink className="py-6 lg:py-7">
                <div className="mb-3 flex items-baseline gap-3 sm:gap-4">
                  <span className="font-eb-garamond text-base font-medium text-[#C6A02C] lg:text-[15.746px] lg:font-normal lg:text-[#C8C2B6]">
                    {item.number}
                  </span>
                  <h3 className="font-eb-garamond text-xl font-semibold leading-tight text-[#111] lg:font-archivo-narrow lg:text-[22.417px] lg:font-bold lg:uppercase lg:leading-none">
                    {item.title}
                  </h3>
                </div>
                <p className="font-eb-garamond text-sm font-normal leading-[160%] text-[#4A4844] lg:text-[17.933px] lg:leading-normal lg:text-[#21211C] lg:opacity-70">
                  {item.description}
                </p>
              </HoverShrink>
            </FadeUp>
          ))}

          <div className="hidden h-1 w-full bg-[#111] lg:block" />
        </div>
      </div>
    </section>
  );
}
