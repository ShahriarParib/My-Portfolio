import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ZoomableImage from "@/components/ZoomableImage";
import { ACHIEVEMENTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "AI Hackathon 3rd Prize, National Science Carnival, Math & Physics Olympiads, and HSC/SSC Board Merit Scholarships.",
};

export default function AchievementsPage() {
  const photoAchievements = ACHIEVEMENTS.filter((a) => Boolean(a.image));
  const scholarshipAchievements = ACHIEVEMENTS.filter((a) => !a.image);

  return (
    <div className="animate-fade-up">
      <PageHeader title="Achievements" />

      {/* Hackathons & Olympiads */}
      <section className="border-b border-[#E3E0D7] bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">
            Hackathons & Olympiads
          </h2>

          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {photoAchievements.map((item) => (
              <article
                key={item.title}
                className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-5"
              >
                <div>
                  {item.image && (
                    <ZoomableImage
                      src={item.image}
                      alt={item.title}
                      subtitle={`${item.event} · ${item.award}`}
                      aspectClass="aspect-[4/3]"
                      fit={item.fit ?? "contain"}
                    />
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#17191C] px-3 py-0.5 font-mono-code text-[11px] font-medium text-[#F7F6F2]">
                      {item.award}
                    </span>
                    <span className="font-mono-code text-xs text-[#686E78]">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-[#17191C]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#525862]">{item.event}</p>
                </div>

                {(item.institution || item.regOrNote) && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFECE6] pt-3 font-mono-code text-[11px] text-[#686E78]">
                    {item.institution && <span>{item.institution}</span>}
                    {item.regOrNote && <span>{item.regOrNote}</span>}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Merit Scholarships */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">
            Board & Govt. Merit Scholarships
          </h2>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {scholarshipAchievements.map((item) => (
              <div
                key={item.title}
                className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#F7F6F2] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs text-[#9A6E2F]">
                      {item.year}
                    </span>
                    <span className="rounded-full bg-[#17191C] px-3 py-0.5 font-mono-code text-[11px] font-semibold text-[#F7F6F2]">
                      {item.award}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-[#17191C]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#525862]">{item.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
