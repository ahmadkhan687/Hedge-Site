import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

export default function AboutDisciplineSection() {
  return (
    <section className="px-5 py-16 sm:px-8 lg:px-[120px] lg:py-[120px]">
      <div className="mx-auto grid w-full max-w-[1488px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-6">
            <p className="font-inter text-sm font-medium uppercase text-[#C6A02C]">
              Capabilities
            </p>
            <h2 className="font-eb-garamond text-[clamp(2rem,4vw,56px)] font-medium leading-[1.2] text-[#111]">
              Technology built around your needs.
            </h2>
          </div>

          <div className="flex flex-col gap-6 font-inter text-lg font-normal leading-[1.8] text-[#6B665F]">
            <p>
              We create technology that adapts to your needs, protects your data
              and gives you greater control over how you work.
            </p>
            <p>
              As businesses rely more on digital tools and connected systems,
              keeping data secure and maintaining control over how technology
              works is becoming increasingly important. We design systems around
              clearly defined data boundaries and your deployment requirements.
            </p>
            <p>
              We build technology to become a lasting capability inside your
              company.
            </p>
          </div>
        </div>

        <div className="w-full overflow-hidden lg:max-w-[704px]">
          <MobileOptimizedImage
            mobileMaxWidth={640}
            src="/About/Artboard%202.webp"
            alt="The Sovereign Stack display in an urban transit setting"
            width={704}
            height={640}
            className="h-auto w-full object-contain"
            sizes="(max-width: 1024px) 100vw, 704px"
          />
        </div>
      </div>
    </section>
  );
}
