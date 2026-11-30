"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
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
          className="group flex items-center gap-2.5 text-[#17191C] transition-opacity hover:opacity-85"
        >
          <img
            src={PROFILE.mainImage}
            alt={PROFILE.shortName}
            className="h-9 w-9 rounded-full border border-[#D8D4CA] object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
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
          </div>
        </div>
      )}
    </header>
  );
}
