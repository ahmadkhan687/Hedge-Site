import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

const scales = [
  {
    label: "Grand",
    title: "Across regions.",
    body: "A coordinated campaign with implications for a brand, spread across several regions.",
  },
  {
    label: "Micro",
    title: "One account, one clip.",
    body: "A single synthetic clip or impersonation account flagged early so your team can review and respond.",
  },
];

export default function DomainsScaleSection() {
  return (
    <section
      id="domains-scale"
      className="scroll-mt-24 px-5 py-16 sm:px-8 lg:px-[120px] lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1488px] flex-col gap-12 lg:gap-16">
        <p className="font-barlow-condensed text-[24px] font-extrabold uppercase text-[#C6A02C]">
          Every scale
        </p>

        <h2 className="max-w-[980px] font-eb-garamond text-[clamp(2.25rem,6vw,72px)] font-medium leading-[1.1] text-[#111]">
          From a single account to activity across regions.
        </h2>

        <div className="w-full overflow-hidden">
          <MobileOptimizedImage
            src="/Domains/D5.webp"
            alt="Office buildings under a dark sky with lit interiors"
            width={1024}
            height={351}
            className="h-auto w-full object-contain"
            sizes="(max-width: 1488px) 100vw, 1488px"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-10">
          {scales.map((scale, index) => (
            <div
              key={scale.label}
              className={`flex flex-col gap-6 ${
                index === 0 ? "sm:border-r sm:border-[#1E2124]/20 sm:pr-10" : ""
              }`}
            >
              <p className="font-barlow-condensed text-[20px] font-extrabold uppercase text-[#C6A02C]">
                {scale.label}
              </p>
              <p className="font-eb-garamond text-[28px] font-medium italic leading-normal text-[#111]">
                {scale.title}
              </p>
              <p className="font-inter text-lg font-normal leading-[1.6] text-[#6B665F]">
                {scale.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
