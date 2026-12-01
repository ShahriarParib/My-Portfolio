import type { Metadata } from "next";
import { Calendar, MapPin, Hash, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ZoomableImage from "@/components/ZoomableImage";
import { TRAINING_AND_ATTACHMENT, WORK_EXPERIENCE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience & Training",
  description:
    "TechOptions AI/LLM Research Intern (BanglaLLM), Brain Machine AI 3-Week Industrial Attachment, and EDGE DS4 Full-Stack Web Development Training.",
};

export default function ExperiencePage() {
  return (
    <div className="animate-fade-up">
      <PageHeader title="Experience & Training" />

      {/* Work Experience */}
      <section className="border-b border-[#E3E0D7] bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">Work Experience</h2>

          <div className="mt-5 space-y-5">
            {WORK_EXPERIENCE.map((exp) => (
              <article
                key={exp.role}
                className="card-lift rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#EFECE6] pb-5 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    {exp.logo && (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-1.5 shadow-2xs">
                        <img
                          src={exp.logo}
                          alt={exp.organization}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-[#17191C] sm:text-3xl">
                        {exp.organization}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#464B54]">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 text-xs text-[#525862] sm:text-right">
                    <span className="inline-flex items-center gap-1.5 sm:justify-end">
                      <Calendar className="h-3.5 w-3.5 text-[#9A6E2F]" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 sm:justify-end">
                      <MapPin className="h-3.5 w-3.5 text-[#9A6E2F]" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#464B54]">
                  {exp.bullets[0]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Training & Industrial Attachment */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">
            Training & Industrial Attachment
          </h2>

          <div className="mt-5 space-y-6">
            {TRAINING_AND_ATTACHMENT.map((item) => (
              <div
                key={item.title}
                className={`card-lift rounded-2xl border border-[#E3E0D7] bg-[#F7F6F2] p-6 sm:p-7 ${
                  item.image ? "grid items-center gap-6 lg:grid-cols-12" : ""
                }`}
              >
                <div className={item.image ? "lg:col-span-7" : ""}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      {item.logo && (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#D8D4CA] bg-[#000000] shadow-2xs">
                          <img
                            src={item.logo}
                            alt={item.organization}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                      <div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#17191C] px-3 py-0.5 font-mono-code text-[11px] text-[#F7F6F2]">
                          <Clock className="h-3 w-3" />
                          {item.duration}
                        </span>
                        <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#17191C]">
                          {item.organization}
                        </h3>
                      </div>
                    </div>

                    {item.location && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#525862]">
                        <MapPin className="h-3.5 w-3.5 text-[#9A6E2F]" />
                        {item.location}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-base font-semibold text-[#25292E]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-[#525862]">{item.program}</p>

                  {(item.period || item.serialNo) && (
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#464B54]">
                      {item.period && (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3E0D7] bg-[#FFFFFF] px-3 py-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#9A6E2F]" />
                          {item.period}
                          {item.issuedDate ? ` · Issued ${item.issuedDate}` : ""}
                        </span>
                      )}
                      {item.serialNo && (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3E0D7] bg-[#FFFFFF] px-3 py-1.5 font-mono-code">
                          <Hash className="h-3.5 w-3.5 text-[#9A6E2F]" />
                          {item.serialNo}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-3 text-sm text-[#464B54]">
                    {item.topics.join(" · ")}
                  </p>
                </div>

                {item.image && (
                  <div className="lg:col-span-5">
                    <ZoomableImage
                      src={item.image}
                      alt={`${item.organization} — ${item.title}`}
                      subtitle={
                        item.serialNo
                          ? `Serial: ${item.serialNo}`
                          : `${item.organization} · ${item.duration}`
                      }
                      aspectClass="aspect-[4/3]"
                      fit={item.fit ?? "contain"}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
