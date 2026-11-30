import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { EDUCATION, LANGUAGES, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="animate-fade-up">
      {/* Hero + Bio */}
      <section className="border-b border-[#E3E0D7] bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono-code text-xs uppercase tracking-widest text-[#9A6E2F]">
                {PROFILE.headlineResearch}
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#17191C] sm:text-5xl">
                {PROFILE.fullName}
              </h1>

              <p className="mt-2.5 text-base font-medium text-[#3A3F47] sm:text-lg">
                {PROFILE.headlinePrimary}
              </p>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#525862] sm:text-base">
                {PROFILE.bioParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm text-[#5E646E]">
                <MapPin className="h-4 w-4 text-[#9A6E2F]" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/research"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#17191C] px-6 py-2.5 text-sm font-semibold text-[#F7F6F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2B3037]"
                >
                  Research
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-[#17191C] bg-[#FFFFFF] px-6 py-2.5 text-sm font-semibold text-[#17191C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAE7DF]"
                >
                  Projects
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4D0C5] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#3A3F47] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#17191C] hover:text-[#17191C]"
                >
                  Contact
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="card-lift rounded-3xl border border-[#E3E0D7] bg-[#FFFFFF] p-3">
                <div className="overflow-hidden rounded-2xl bg-[#EFECE6]">
                  <img
                    src={PROFILE.mainImage}
                    alt="Al Shahriar Hossain"
                    className="aspect-[5/4] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="border-b border-[#E3E0D7] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-[#17191C]">
            Education
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#F7F6F2] p-5"
              >
                <div>
                  <p className="font-mono-code text-xs text-[#9A6E2F]">{edu.period}</p>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-[#17191C]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#464B54]">{edu.institution}</p>
                  <p className="text-xs text-[#686E78]">{edu.location}</p>
                </div>

                {edu.badge && (
                  <p className="mt-4 border-t border-[#E3E0D7] pt-3 font-mono-code text-xs font-medium text-[#17191C]">
                    {edu.badge}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills & Languages */}
      <section className="bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-[#17191C]">
            Skills & Languages
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-5"
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#17191C]">
                    {group.category}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#464B54]">
                    {group.items.join(" · ")}
                  </p>
                </div>
              </div>
            ))}

            {/* Languages Card */}
            <div className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-5">
              <div>
                <h3 className="text-sm font-semibold text-[#17191C]">Languages</h3>
                <div className="mt-3 space-y-2">
                  {LANGUAGES.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between rounded-lg border border-[#E3E0D7] bg-[#F7F6F2] px-3 py-1.5 text-xs"
                    >
                      <span className="font-semibold text-[#17191C]">{lang.name}</span>
                      <span className="text-[#5E646E]">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
