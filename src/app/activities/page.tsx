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
  const withMedia = ACTIVITIES.filter((a) => a.poster || (a.images && a.images.length > 0));

  const singlePhotoActivities = withMedia.filter((a) => {
    const count = (a.poster ? 1 : 0) + (a.images?.length ?? 0);
    return count === 1;
  });

  const multiPhotoActivities = withMedia.filter((a) => {
    const count = (a.poster ? 1 : 0) + (a.images?.length ?? 0);
    return count > 1;
  });

  const textOnly = ACTIVITIES.filter((a) => !a.poster && (!a.images || a.images.length === 0));

  return (
    <div className="animate-fade-up">
      <PageHeader title="Co-Curricular Activities" />

      {/* Roles paired directly with their own photos/posters — Balanced 3-col layout */}
      <section className="border-b border-[#E3E0D7] bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {singlePhotoActivities.map((act) => {
              const photo = act.poster
                ? {
                    src: act.poster,
                    caption: `${act.role} — ${act.organization}`,
                    fit: "contain" as const,
                  }
                : {
                    src: act.images![0].src,
                    caption: act.images![0].caption,
                    fit: "cover" as const,
                  };

              return (
                <article
                  key={`${act.role}-${act.organization}`}
                  className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-5"
                >
                  <div>
                    <h2 className="text-base font-semibold text-[#17191C]">
                      {act.role}
                    </h2>
                    <p className="mt-0.5 text-sm text-[#464B54]">
                      {act.organization}
                    </p>
                  </div>

                  <div className="mt-4">
                    <ZoomableImage
                      src={photo.src}
                      alt={photo.caption}
                      subtitle={act.organization}
                      aspectClass="aspect-[3/4]"
                      objectPosition="object-top"
                      fit={photo.fit}
                    />
                  </div>
                </article>
              );
            })}

            {multiPhotoActivities.map((act) => {
              const photos = [
                ...(act.poster
                  ? [
                      {
                        src: act.poster,
                        caption: `${act.role} — ${act.organization}`,
                        fit: "contain" as const,
                      },
                    ]
                  : []),
                ...(act.images ?? []).map((img) => ({
                  src: img.src,
                  caption: img.caption,
                  fit: "cover" as const,
                })),
              ];

              return (
                <article
                  key={`${act.role}-${act.organization}`}
                  className="card-lift md:col-span-3 rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-5 sm:p-6"
                >
                  <div>
                    <h2 className="text-lg font-semibold text-[#17191C]">
                      {act.role}
                    </h2>
                    <p className="mt-0.5 text-sm text-[#464B54]">
                      {act.organization}
                    </p>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-3">
                    {photos.map((photo) => (
                      <div key={photo.src}>
                        <ZoomableImage
                          src={photo.src}
                          alt={photo.caption}
                          subtitle={act.organization}
                          aspectClass="aspect-[3/4]"
                          objectPosition="object-top"
                          fit={photo.fit}
                        />
                        <p className="mt-2 text-xs text-[#525862]">
                          {photo.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Leadership & Society Roles */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">
            Other Roles &amp; Memberships
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {textOnly.map((act) => (
              <div
                key={`${act.role}-${act.organization}`}
                className="card-lift rounded-2xl border border-[#E3E0D7] bg-[#F7F6F2] p-5"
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
    </div>
  );
}
