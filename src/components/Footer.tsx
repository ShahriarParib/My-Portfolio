import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[#E3E0D7] bg-[#EFECE6] text-[#17191C]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-[#17191C]">{PROFILE.fullName}</p>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#464B54]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#17191C]"
              >
                <Mail className="h-3.5 w-3.5 text-[#9A6E2F]" />
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#17191C]"
              >
                <Phone className="h-3.5 w-3.5 text-[#9A6E2F]" />
                {PROFILE.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#9A6E2F]" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-xs font-medium text-[#17191C]">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 rounded-full border border-[#D8D4CA] bg-[#FFFFFF] px-3.5 py-1.5 transition-all hover:-translate-y-0.5 hover:border-[#17191C]"
            >
              LinkedIn{" "}
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 rounded-full border border-[#D8D4CA] bg-[#FFFFFF] px-3.5 py-1.5 transition-all hover:-translate-y-0.5 hover:border-[#17191C]"
            >
              GitHub{" "}
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
