import Link from "next/link";
import VarroBannerScrollButton from "@/components/varro/VarroBannerScrollButton";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

const faculties = [
  {
    title: "THE EYES",
    body: "Automated tools collect and process information from the sources you choose.",
    bodyMobile:
      "Automated tools collect and process information from the sources you choose.",
  },
  {
    title: "THE UNDERSTANDING",
    body: "Language models help surface themes and relationships across supported languages.",
    bodyMobile:
      "Language models help surface themes and relationships across supported languages.",
  },
  {
    title: "THE LEARNING",
    body: "Past findings stay available for comparison, so your team can see how something new relates to patterns seen before. Retention settings are agreed with each client.",
    bodyMobile:
      "Past findings stay available for comparison, so your team can see how something new relates to patterns seen before. Retention settings are agreed with each client.",
  },
];

export default function VarroIntelligenceSection() {
  return (
    <section className="bg-[#F5F0E8] pb-8 lg:pb-12">
      <div className="px-5 sm:px-8 lg:px-20">
        <div className="mx-auto flex w-full max-w-[1568px] flex-col gap-8 lg:flex-row lg:items-start lg:justify-center lg:gap-12">
          <Link
            href="/sovereignty"
            className="hidden h-[120px] w-[220px] shrink-0 flex-col gap-2 rounded-sm border border-[#2C2A26] bg-[#F5F0E8] p-3 text-inherit no-underline transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A02C] lg:flex"
          >
            <p className="font-eb-garamond text-[20px] font-bold uppercase leading-normal text-[#4A4844]">
              Faculty
            </p>
            <div className="h-px w-6 bg-[#2C2A26]/25" />
            <p className="font-eb-garamond text-[16px] font-normal leading-[1.35] text-[#4A4844]">
              Technology you can control
            </p>
          </Link>

          <div className="flex max-w-[624px] flex-col gap-8 text-[#4A4844] lg:gap-14">
            <p className="font-inter text-base font-normal leading-[1.7] text-[#333] lg:hidden">
              Varro brings information from multiple sources into one connected
              view.
            </p>

            <p className="hidden font-inter text-lg font-normal leading-[1.8] lg:block lg:text-xl">
              Varro brings information from multiple sources into one connected
              view. Access is limited to authorised users, with controls set
              around how your team works.
            </p>

            <div className="flex flex-col gap-8 lg:gap-9">
              {faculties.map((faculty) => (
                <div key={faculty.title} className="flex flex-col gap-2">
                  <h3 className="font-eb-garamond text-[22px] font-bold uppercase leading-normal text-[#2C2A26] lg:text-[26px]">
                    {faculty.title}
                  </h3>
                  <p className="font-inter text-base font-normal leading-[1.7] text-[#333] lg:hidden">
                    {faculty.bodyMobile}
                  </p>
                  <p className="hidden font-inter text-lg font-normal leading-[1.8] lg:block lg:text-xl">
                    {faculty.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <blockquote className="hidden max-w-[405px] font-eb-garamond text-[clamp(1.75rem,4vw,48px)] font-normal leading-[1.25] text-[#2C2A26] lg:block lg:pt-[120px]">
            &ldquo;Varro identifies relevant findings, while your team stays in
            control of every decision.&rdquo;
          </blockquote>
        </div>

        <blockquote className="mx-auto mt-10 max-w-[1568px] pb-6 font-eb-garamond text-[clamp(1.75rem,7vw,2.5rem)] font-normal leading-[1.35] text-[#2C2A26] lg:hidden">
          &ldquo;Varro identifies relevant findings, while your team stays in
          control of every decision.&rdquo;
        </blockquote>
      </div>

      <VarroBannerScrollButton className="relative mt-6 block w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 sm:mt-16 lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C6A02C]">
        <MobileOptimizedImage
          mobileMaxWidth={2048}
          src="/Varro/varo2.webp"
          alt="Varro targeting interface visual"
          width={5184}
          height={1800}
          className="h-auto w-full object-contain"
          sizes="(max-width: 1024px) 100vw, 1728px"
        />
      </VarroBannerScrollButton>

      <VarroBannerScrollButton className="relative mt-20 hidden w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 lg:block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C6A02C]">
        <MobileOptimizedImage
          mobileMaxWidth={2048}
          src="/Varro/varo2.webp"
          alt="Varro targeting interface visual"
          width={5184}
          height={1800}
          className="h-auto w-full object-contain"
          sizes="(max-width: 1728px) 100vw, 1728px"
        />
      </VarroBannerScrollButton>
    </section>
  );
}
