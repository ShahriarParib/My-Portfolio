"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname === `${href}/`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3E0D7] bg-[#F7F6F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-[#17191C] transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#17191C] font-serif-display text-base text-[#F7F6F2] transition-transform duration-300 group-hover:scale-105">
            S
          </span>
          <span className="text-sm font-semibold tracking-tight text-[#17191C]">
            {PROFILE.shortName}
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-[#17191C] text-[#F7F6F2]"
                    : "text-[#464B54] hover:-translate-y-0.5 hover:bg-[#EAE7DF] hover:text-[#17191C]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#17191C] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#17191C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#17191C] hover:text-[#F7F6F2]"
          >
            <Download className="h-3.5 w-3.5" />
            CV
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="inline-flex xl:hidden items-center justify-center rounded-lg border border-[#D8D4CA] bg-[#FFFFFF] p-2 text-[#17191C]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-[#E3E0D7] bg-[#FFFFFF]">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "border-[#17191C] bg-[#17191C] text-[#F7F6F2]"
                        : "border-[#E3E0D7] bg-[#F7F6F2] text-[#3A3F47] hover:border-[#17191C] hover:text-[#17191C]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-4 border-t border-[#E3E0D7] pt-3">
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#17191C] px-4 py-2 text-xs font-semibold text-[#F7F6F2]"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
