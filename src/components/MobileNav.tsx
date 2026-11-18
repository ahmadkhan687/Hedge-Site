"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/gtm";
import { navItems } from "@/lib/nav";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label="Toggle menu"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
      >
        <span
          className={`h-0.5 w-6 bg-black transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
        />
        <span
          className={`h-0.5 w-6 bg-black transition-opacity ${open ? "opacity-0" : ""}`}
        />
        <span
          className={`h-0.5 w-6 bg-black transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 border-b border-[#1E2124] bg-[#F4F0EA] px-5 py-6 shadow-sm">
          <ul className="flex flex-col gap-4">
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
                          location: "nav_mobile",
                        });
                      }
                      setOpen(false);
                    }}
                    className={`inline-flex w-fit items-center gap-1 font-inter text-[16px] font-medium leading-[125%] tracking-normal ${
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
        </div>
      )}
    </div>
  );
}
