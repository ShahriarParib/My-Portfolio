"use client";

import { useState } from "react";
import { Calendar, Clock, Hash } from "lucide-react";
import ZoomableImage from "@/components/ZoomableImage";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";

const CATEGORIES: Array<"All" | CertificationItem["category"]> = [
  "All",
  "AI & Research",
  "Software Engineering",
];

export default function CertificationsGallery() {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selected === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === selected);

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-[#E3E0D7] pb-5">
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                active
                  ? "bg-[#17191C] text-[#F7F6F2]"
                  : "border border-[#DCD8CE] bg-[#FFFFFF] text-[#464B54] hover:-translate-y-0.5 hover:border-[#17191C] hover:text-[#17191C]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-7 grid gap-6 md:grid-cols-2">
        {filtered.map((cert) => (
          <article
            key={cert.title}
            className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-5"
          >
            <div>
              <div className="mb-4">
                <ZoomableImage
                  src={cert.image}
                  alt={cert.title}
                  subtitle={`${cert.issuer}${cert.date ? ` · ${cert.date}` : ""}`}
                  aspectClass="aspect-[4/3]"
                  fit="contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#EFECE6] px-3 py-0.5 font-mono-code text-[11px] font-medium text-[#17191C]">
                  {cert.category}
                </span>
                {cert.duration && (
                  <span className="inline-flex items-center gap-1 font-mono-code text-[11px] text-[#5E646E]">
                    <Clock className="h-3 w-3" />
                    {cert.duration}
                  </span>
                )}
              </div>

              <h2 className="mt-3 text-lg font-semibold leading-snug text-[#17191C]">
                {cert.title}
              </h2>
              <p className="mt-1 text-sm text-[#525862]">{cert.issuer}</p>
            </div>

            {(cert.date || cert.credentialId) && (
              <div className="mt-4 space-y-1.5 border-t border-[#EFECE6] pt-3 text-xs text-[#5E646E]">
                {cert.date && (
                  <p className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-[#9A6E2F]" />
                    <span>{cert.date}</span>
                  </p>
                )}
                {cert.credentialId && (
                  <p className="flex items-start gap-2 break-all font-mono-code text-[11px]">
                    <Hash className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A6E2F]" />
                    <span>{cert.credentialId}</span>
                  </p>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
