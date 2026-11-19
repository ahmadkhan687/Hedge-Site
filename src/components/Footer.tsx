import Link from "next/link";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { WordReveal } from "@/components/ui/text-reveal";

const exploreLinks = [
  { label: "What We Deliver", href: "/#operating-model" },
  { label: "Independence", href: "/sovereignty" },
  { label: "VARRO", href: "/varro" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Perspectives", href: "/perspectives" },
  { label: "Talk to Hedge", href: "/request-access" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/thehedgecollective/",
    external: true,
  },
  { label: "Privacy Policy", href: "/privacy" },
];

const linkClasses =
  "font-inter text-[20px] font-medium leading-[1.45] text-white/80 no-underline transition-opacity hover:text-white hover:opacity-70";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <div className="mx-auto flex w-full max-w-[1728px] flex-col gap-15 px-6 py-7 sm:px-8 sm:py-8 lg:gap-16 lg:px-16 lg:py-12">
        <div className="flex flex-col items-start gap-4 border-b border-white/15 pb-16 sm:gap-15 sm:pb-17">
          <WordReveal
            as="h2"
            className="mt-20 font-eb-garamond text-[92px] font-medium leading-[1.1] text-white"
            segments={[{ text: "What problem are you trying to solve?" }]}
          />
          <p className="max-w-[880px] font-inter font-medium text-[28px] leading-[1.5] text-white/75">
            Tell us what&apos;s at stake. We&apos;ll help you make better
            decisions about what comes next.
          </p>
          <TrackedLink
            href="/request-access"
            event="request_access_click"
            eventParams={{ location: "footer_talk_to_hedge" }}
            className="inline-flex h-[56px] w-full max-w-[342px] items-center justify-center bg-white px-6 py-5 text-center font-inter text-[18px] font-medium leading-[100%] tracking-normal text-black no-underline transition-opacity hover:opacity-80"
          >
            Talk to Hedge
          </TrackedLink>
        </div>

        <div className="grid grid-cols-[1.25fr_0.6fr_0.75fr] gap-4 py-1 sm:gap-6">
          <div className="flex flex-col items-start gap-8">
            <p className="font-inter text-[26px] font-medium uppercase leading-[1.3] tracking-[0.03em] text-white">
              The Hedge Collective.
            </p>
            <p className="font-eb-garamond text-[30px] leading-[1.3] text-white/85">
              Systems for serious outcomes.
            </p>
            <p className="font-inter text-[20px] leading-[1.4] text-white/65   ">
              London, United Kingdom.
            </p>
          </div>

          <nav aria-label="Explore">
            <h3 className="mb-8 font-inter text-[22px] font-medium leading-[1.3] text-white">
              Explore
            </h3>
            <ul className="flex flex-col items-start gap-6">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClasses}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="mb-8 font-inter text-[22px] font-medium leading-[1.3] text-white">
              Company
            </h3>
            <ul className="flex flex-col items-start gap-6">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <TrackedLink
                      href={item.href}
                      event="linkedin_click"
                      eventParams={{ location: "footer_company" }}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClasses}
                    >
                      {item.label}
                    </TrackedLink>
                  ) : (
                    <Link href={item.href} className={linkClasses}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-white/15 pt-3">
          <p className="mt-4 font-inter text-[18px] leading-[1.4] text-white/65">
            © 2026 The Hedge Collective. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

