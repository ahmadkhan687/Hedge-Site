import Link from "next/link";
import MobileOptimizedImage from "@/components/ui/MobileOptimizedImage";

const features = [
  "Model-agnostic by design.",
  "No single-vendor dependency. As better tools emerge, you adopt them, always on your own terms.",
  "Independence isn't an add-on. It's the architecture.",
];

export default function SovereigntyJurisdictionSection() {
  return (
    <section className="bg-[#F4F0EA] px-5 py-12 sm:px-8 lg:border lg:border-[#111] lg:px-[82px] lg:py-[125px]">
      {/* —— Mobile layout —— */}
      <div className="mx-auto flex w-full max-w-[1488px] flex-col gap-10 lg:hidden">
        <div className="flex flex-col gap-5">
          <p className="font-inter text-xs font-extrabold uppercase tracking-[0.06em] text-[#C6A02C]">
            Your environment
          </p>
          <h2 className="max-w-[340px] font-eb-garamond text-[clamp(2rem,8vw,2.5rem)] font-medium leading-[1.15] text-[#111]">
            Within your environment. On your terms.
          </h2>
          <p className="font-inter text-base font-normal leading-[1.65] text-[#6B665F]">
            Deployment options shaped by where your data needs to live and who
            needs access to it.
          </p>
        </div>

        <div className="w-full overflow-hidden">
          <MobileOptimizedImage
            src="/Sovereignity/sov1.webp"
            alt="Secure entrance set into a concrete facade"
            width={1024}
            height={558}
            className="h-auto w-full object-contain"
            sizes="(max-width: 1023px) 100vw, 0px"
          />
        </div>

        <div className="flex flex-col border border-[#111] bg-white p-6">
          <div className="flex flex-col gap-3 pb-6">
            <p className="font-eb-garamond text-[28px] font-medium text-[#111]">
              Our Approach
            </p>
            <p className="font-inter text-base font-normal leading-6 text-[#6B665F]">
              Lasting capability matters. We focus on knowledge transfer,
              control and long-term independence.
            </p>
          </div>

          <div className="h-px w-full bg-[#111]/10" />

          <div className="flex flex-col gap-3 py-6">
            <div className="flex items-center gap-2.5">
              <span className="size-1.5 shrink-0 rounded-sm bg-[#C6A02C]" />
              <p className="font-inter text-xs font-extrabold uppercase tracking-[0.08em] text-[#C6A02C]">
                Your control
              </p>
            </div>
            <p className="font-eb-garamond text-2xl font-medium leading-[1.2] text-[#111]">
              More control. Less dependence on any single supplier.
            </p>
            <p className="font-inter text-base font-normal leading-6 text-[#6B665F]">
              Technology for organizations making high-impact decisions.
            </p>
          </div>

          <div className="h-px w-full bg-[#111]/10" />

          <div className="flex flex-col gap-4 py-6">
            <div className="flex items-center gap-2.5">
              <span className="size-1.5 shrink-0 rounded-sm bg-[#C6A02C]" />
              <p className="font-inter text-base font-normal leading-6 text-[#111]">
                Model-agnostic by design.
              </p>
            </div>

            <div className="flex gap-4">
              <span className="w-1 shrink-0 bg-[#C6A02C]" aria-hidden="true" />
              <p className="font-inter text-base font-normal leading-6 text-[#111]">
                No vendor lock-in. As better tools emerge, adopt them on your
                terms.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 border border-[#111] p-5">
            <p className="font-inter text-xs font-extrabold uppercase tracking-[0.08em] text-[#C6A02C]">
              No lock-in
            </p>
            <p className="font-eb-garamond text-lg font-normal leading-[1.4] text-[#111]">
              Built to keep working after the project ends.
            </p>
          </div>
        </div>
      </div>

      {/* —— Desktop layout —— */}
      <div className="mx-auto hidden w-full max-w-[1488px] grid-cols-2 gap-16 lg:grid">
        <div className="flex flex-col gap-8">
          <div className="w-full max-w-[642px] overflow-hidden">
            <MobileOptimizedImage
              src="/Sovereignity/sov1.webp"
              alt="Secure entrance set into a concrete facade"
              width={1024}
              height={558}
              className="h-auto w-full object-contain"
              sizes="642px"
            />
          </div>

          <div className="flex justify-start">
            <Link
              href="/about"
              className="inline-flex h-7 items-center border border-[#111] px-4 font-inter text-base font-extrabold uppercase text-[#111] no-underline transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A02C]"
            >
              More Control
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-8">
            <p className="font-inter text-base font-extrabold uppercase text-[#C6A02C]">
              Your environment
            </p>
            <h2 className="font-eb-garamond text-[clamp(2rem,4vw,56px)] font-medium leading-[1.2] text-[#111]">
              Within your environment. On your terms.
            </h2>
            <p className="font-inter text-lg font-normal leading-[1.6] text-[#6B665F] sm:text-[22px]">
              Deployment options shaped by where your data needs to live and who
              needs access to it.
            </p>
          </div>

          <div className="flex flex-col gap-6 border border-[#111] bg-white p-6">
            <div className="flex flex-col gap-3">
              <p className="font-eb-garamond text-[28px] font-medium text-[#111]">
                Our Approach
              </p>
              <p className="font-inter text-base font-normal leading-6 text-[#6B665F]">
                Lasting capability matters. We focus on knowledge transfer,
                control and long-term independence.
              </p>
            </div>

            <div className="h-px w-full bg-[#111]/[0.08]" />

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 shrink-0 rounded-sm bg-[#C6A02C]" />
                <p className="font-inter text-base font-extrabold uppercase tracking-[0.96px] text-[#C6A02C]">
                  Your control
                </p>
              </div>
              <p className="font-eb-garamond text-2xl font-medium leading-[30px] text-[#111]">
                More control. Less dependence on any single supplier.
              </p>
              <p className="font-inter text-base font-normal leading-6 text-[#6B665F]">
                Technology for organizations making high-impact decisions.
              </p>
            </div>

            <div className="h-px w-full bg-[#111]/[0.08]" />

            <div className="flex flex-col gap-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-sm bg-[#C6A02C]" />
                  <p className="font-inter text-base font-normal leading-6 text-[#111]">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#111] pb-5">
              <p className="font-inter text-base font-extrabold uppercase tracking-[0.96px] text-[#C6A02C]">
                No lock-in
              </p>
              <p className="font-eb-garamond text-lg font-normal leading-[26px] text-[#111]">
                Built to keep working after the project ends.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
