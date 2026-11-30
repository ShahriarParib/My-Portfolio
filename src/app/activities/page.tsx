import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ZoomableImage from "@/components/ZoomableImage";
import { ACTIVITIES } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Co-curricular roles at CUET Computer Club, IEEE CS CUET, Prodip School, Green For Peace, and NHSPC 2026.",
};

export default function ActivitiesPage() {
  const committeePosters = ACTIVITIES.filter((a) => Boolean(a.poster));
  const galleryItems = ACTIVITIES.flatMap((a) =>
    (a.images ?? []).map((img) => ({
      ...img,
      organization: a.organization,
    }))
  );

  return (
    <div className="animate-fade-up">
      <PageHeader title="Co-Curricular Activities" />

      {/* Roles */}
      <section className="border-b border-[#E3E0D7] bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">
            Leadership & Volunteering
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {ACTIVITIES.map((act) => (
              <div
                key={`${act.role}-${act.organization}`}
                className="card-lift rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-5"
              >
                <h3 className="text-base font-semibold text-[#17191C]">
                  {act.role}
                </h3>
                <p className="mt-1 text-sm text-[#464B54]">{act.organization}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Committee Posters */}
      <section className="border-b border-[#E3E0D7] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">
            Executive Committee
          </h2>

          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {committeePosters.map((act) => (
              <div
                key={act.organization}
                className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#F7F6F2] p-4"
              >
                {act.poster && (
                  <ZoomableImage
                    src={act.poster}
                    alt={`${act.role} — ${act.organization}`}
                    subtitle={`${act.organization} (2026–2027)`}
                    aspectClass="aspect-[4/5]"
                    fit="contain"
                  />
                )}
                <div className="mt-3">
                  <p className="text-sm font-semibold text-[#17191C]">{act.role}</p>
                  <p className="text-xs text-[#525862]">{act.organization}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteering Photos */}
      <section className="bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">
            Volunteering & Events
          </h2>

          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {galleryItems.map((item) => (
              <div
                key={item.src}
                className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-4"
              >
                <ZoomableImage
                  src={item.src}
                  alt={item.caption}
                  subtitle={item.organization}
                  aspectClass="aspect-[3/4]"
                  objectPosition="object-top"
                  fit="cover"
                />
                <p className="mt-3 text-xs font-medium text-[#17191C]">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
