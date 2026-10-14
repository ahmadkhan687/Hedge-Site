const audiences = [
  {
    number: "01",
    title: "Institutions",
    body: "Organizations that want clearer insight, better-informed decisions and greater independence.",
  },
  {
    number: "02",
    title: "Global and Regional Brands",
    body: "Brands working through complex markets, fast-moving online conversations, emerging technology and cross-border challenges.",
  },
  {
    number: "03",
    title: "Enterprises",
    body: "Focused on resilience, continuity and responsible technology adoption.",
  },
];

export default function RequestAccessAudienceSection() {
  return (
    <section className="bg-[#F4F0EA] px-5 pb-20 pt-8 sm:px-8 lg:px-[120px] lg:pb-32 lg:pt-16">
      <div className="mx-auto flex w-full max-w-[1488px] flex-col items-center gap-12">
        <p className="font-inter text-sm font-extrabold uppercase text-[#D7A92C]">
          Who it is for
        </p>

        <h2 className="max-w-[1200px] text-center font-eb-garamond text-[clamp(2rem,5vw,72px)] font-medium leading-[1.1] text-[#111]">
          For institutions and brands that
          <br className="hidden lg:block" />{" "}
          <span className="lg:inline-block lg:whitespace-nowrap">
            want clearer insight and greater independence.
          </span>
        </h2>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {audiences.map((audience) => (
            <div
              key={audience.number}
              className="flex flex-col gap-3 rounded-2xl border-t border-[#111]/10 px-6 pb-6 pt-5"
            >
              <p className="font-eb-garamond text-sm font-semibold text-[#111]">
                {audience.number}
              </p>
              <p className="font-eb-garamond text-xl font-semibold leading-[1.2] text-[#111]">
                {audience.title}
              </p>
              <p className="font-inter text-sm font-normal leading-[1.6] text-[#111]">
                {audience.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
