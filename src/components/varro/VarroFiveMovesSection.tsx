import Link from "next/link";

const moves = [
  {
    number: "01 . Discover",
    title: "Notice what is changing.",
    body: "Automated tools surface claims, accounts and clips as they begin to move.",
  },
  {
    number: "02 . Decode",
    title: "Understand how it connects.",
    body: "Helps your team see how accounts relate and, where information is available, how activity may be linked.",
  },
  {
    number: "03 . Decide",
    title: "Clear findings, on one page.",
    body: "What is known, how far it has spread, and what deserves attention next.",
  },
  {
    number: "04 . Deliver",
    title: "The response, in your hands.",
    body: "Options for your team to review. You choose. Nothing acts on its own.",
  },
  {
    number: "05 . Deepen",
    title: "Compare with what came before.",
    body: "Past findings stay available so the next review builds on patterns already seen.",
  },
];

export default function VarroFiveMovesSection() {
  return (
    <section className="bg-[#080810]">
      <Link
        href="/domains"
        aria-label="Go to Domains"
        className="block px-5 py-12 text-inherit no-underline transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C6A02C] sm:px-8 lg:px-[88px] lg:py-[120px]"
      >
        <div className="mx-auto flex w-full max-w-[1568px] flex-col gap-8 lg:gap-[72px]">
          <div className="flex flex-col gap-3 border-b border-white/15 pb-8 lg:gap-4 lg:border-b-0 lg:pb-0">
            <p className="font-archivo-narrow text-[10px] font-normal uppercase tracking-[2px] text-[#C6A02C]">
              02 . The discipline
            </p>
            <h2 className="max-w-[700px] font-eb-garamond text-[clamp(1.875rem,6vw,54px)] font-medium leading-[1.15] tracking-[-0.66px] text-white lg:leading-[1.1]">
              Five moves. The same across focus areas.
            </h2>
          </div>

          <div className="flex flex-col">
            {moves.map((move) => (
              <div
                key={move.number}
                className="flex flex-col gap-3 border-b border-white/15 py-7 last:border-b lg:flex-row lg:gap-8 lg:border-t lg:border-[#C6A02C]/45 lg:py-10 lg:last:border-b"
              >
                <p className="w-full shrink-0 font-archivo-narrow text-[10px] font-normal uppercase tracking-[1.5px] text-[#C6A02C] lg:w-[134px] lg:text-[11px]">
                  {move.number}
                </p>
                <div className="flex flex-col gap-2 lg:gap-4">
                  <h3 className="font-eb-garamond text-[22px] font-normal leading-[1.2] text-white lg:text-[26px] lg:leading-[1.15]">
                    {move.title}
                  </h3>
                  <p className="font-inter text-sm font-normal leading-[1.7] text-[#AAB2C6] lg:text-xl">
                    {move.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Link>
    </section>
  );
}
