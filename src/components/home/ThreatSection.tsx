import Image from "next/image";
import { HOME_CONTENT_SHELL } from "@/components/home/homeLayout";
import { WordReveal } from "@/components/ui/text-reveal";

const methodSteps = [
  {
    number: "01",
    title: "Understand.",
    description: "Define the real problem.",
  },
  {
    number: "02",
    title: "Reimagine.",
    description: "Challenge the assumptions.",
  },
  {
    number: "03",
    title: "Engineer.",
    description: "Build the right intelligence.",
  },
  {
    number: "04",
    title: "Enable.",
    description: "Put it to work.",
  },
  {
    number: "05",
    title: "Prove & Improve.",
    description: "Measure what changed.",
  },
];

export default function ThreatSection() {
  return (
    <section
      id="threat"
      className="mt-20 relative isolate overflow-hidden bg-[#121416] text-[#F4F0EA]"
    >
      <Image
        src="/Home/hedgemethod.png"
        alt=""
        fill
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover object-center opacity-15"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(123.87deg, rgba(0, 0, 0, 0.4) 29.92%, rgba(102, 102, 102, 0.4) 100%)",
          mixBlendMode: "overlay",
        }}
        aria-hidden="true"
      />

      <div
        className={`${HOME_CONTENT_SHELL} relative z-10 flex flex-col gap-8 py-10 sm:gap-10 sm:py-14 lg:gap-12 lg:py-16`}
      >
        <header className="flex flex-col gap-3">
          <p className="font-inter text-[18px] font-medium uppercase leading-[1.25] tracking-[0.04em] text-[#FFFFFF]">
            The Hedge Method
          </p>
          <WordReveal
            as="h2"
            className="font-eb-garamond text-[72px] font-medium leading-[1.08] text-[#FFFFFF]"
            segments={[{ text: "Human ingenuity changes the approach." }]}
          />
          <p className="font-inter  text-[28px] font-medium leading-[1.5] text-[#FFFFFF]">
            Better questions before better tools.
          </p>
        </header>

        <div className="-mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {methodSteps.map((step) => (
            <article
              key={step.number}
              className="flex min-h-[220px] flex-col py-2 sm:px-4 sm:first:pl-0 lg:min-h-[220px] lg:px-5 lg:first:pl-0 lg:last:pr-0"
            >
              <p className="py-5 font-inter text-[17px] font-medium leading-none text-[#FFFFFF]">
                {step.number}
              </p>
              <div className="h-px w-full bg-[#595959]" />

              <h3 className="mt-7 font-eb-garamond text-[30px] font-normal leading-[1.1] text-white">
                {step.title}
              </h3>
              <p className="mt-3 font-inter text-[22px] leading-[1.45] text-white/75">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div className="-mt-18 grid grid-cols-3 gap-x-4 sm:-mt-5 lg:-mt-6 lg:grid-cols-5 lg:gap-x-0">
          <div className="lg:col-span-2 lg:pr-5">
            <div className="h-px w-full bg-[#E83387]/80" />
            <p className="pt-8 font-inter text-[18px] font-medium leading-[1.3] text-white/85">
              Rethink
            </p>
          </div>
          <div className="lg:pr-5">
            <div className="h-px w-full bg-[#E83387]/80" />
            <p className="pt-8 font-inter text-[18px] font-medium leading-[1.3] text-white/85">
              Build
            </p>
          </div>
          <div className="lg:col-span-2">
            <div className="h-px w-full bg-[#E83387]/80" />
            <p className="pt-8 font-inter text-[18px] font-medium leading-[1.3] text-white/85">
              Run
            </p>
          </div>
        </div>

        <p className="max-w-[1200px] font-inter text-[26px] font-medium leading-[1.5] text-white/75">
          Good judgement starts with the right problem. We test the causes,
          establish what needs to change and help put the right response to
          work. We measure the improvements our work can substantiate.
        </p>
      </div>
    </section>
  );
}

