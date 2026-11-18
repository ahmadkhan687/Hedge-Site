"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/gtm";
import { navItems } from "@/lib/nav";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="hidden items-center gap-5 lg:flex xl:gap-8">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        const isContactLink = item.href === "/request-access";

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => {
                if (item.href === "/request-access") {
                  trackEvent("request_access_click", {
                    location: "nav_desktop",
                  });
                }
              }}
              className={`inline-flex items-center gap-1 font-inter text-[16px] font-medium leading-[125%] tracking-normal transition-opacity hover:opacity-70 ${
                isContactLink
                  ? "bg-[#1E2124] px-4 py-2.5 text-[#F4F0EA] no-underline"
                  : `text-[#1E2124] ${isActive ? "underline underline-offset-4" : "no-underline"}`
              }`}
            >
              {item.label}
              {isContactLink ? <span aria-hidden="true">→</span> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
