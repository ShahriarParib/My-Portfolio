import type { Metadata } from "next";
import { ArrowUpRight, ChevronDown, Database, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ZoomableImage from "@/components/ZoomableImage";
import { DATASETS, PUBLICATIONS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Research & Publications",
  description:
    "Four 2026 IEEE international conference publications and published Hydropower & Satellite Climate dataset on Zenodo and Kaggle.",
};

export default function ResearchPage() {
  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Research & Publications"
        subtitle="NLP, LLM Safety, Explainable AI (SHAP), LightGBM & Ensemble Learning"
      />

      {/* IEEE Publications */}
      <section className="border-b border-[#E3E0D7] bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">
            IEEE Conference Publications
          </h2>

          <div className="mt-5 space-y-6">
            {PUBLICATIONS.map((pub) => (
              <article
                key={pub.id}
                className="card-lift rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-6"
              >
                <div className={`grid items-center gap-6 ${pub.image ? "lg:grid-cols-12" : ""}`}>
                  <div className={pub.image ? "lg:col-span-8" : ""}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#17191C] px-2.5 py-1 font-mono-code text-xs font-semibold text-[#F7F6F2]">
                          {pub.shortVenue}
                        </span>
                        {pub.certificateNo && (
                          <span className="rounded-md border border-[#DCD8CE] bg-[#F7F6F2] px-2.5 py-1 font-mono-code text-[11px] text-[#525862]">
                            {pub.certificateNo}
                          </span>
                        )}
                      </div>

                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 rounded-full border border-[#17191C] bg-[#FFFFFF] px-3.5 py-1 font-mono-code text-xs font-medium text-[#17191C] transition-colors hover:bg-[#17191C] hover:text-[#F7F6F2]"
                      >
                        DOI: {pub.doi}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold leading-snug text-[#17191C] sm:text-xl">
                      {pub.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#464B54]">{pub.venue}</p>

                    {pub.coAuthors && (
                      <p className="mt-2 flex items-start gap-2 text-xs text-[#5E646E]">
                        <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A6E2F]" />
                        <span>{pub.coAuthors}</span>
                      </p>
                    )}

                    {pub.presentationDetails && (
                      <p className="mt-1.5 text-xs text-[#686E78]">
                        {pub.presentationDetails}
                      </p>
                    )}
                  </div>

                  {pub.image && (
                    <div className="lg:col-span-4">
                      <ZoomableImage
                        src={pub.image}
                        alt={`${pub.shortVenue} Certificate of Presentation`}
                        subtitle={pub.presentationDetails}
                        aspectClass="aspect-[4/3]"
                        fit="contain"
                      />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Published Dataset — Compact */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-[#17191C]" />
            <h2 className="text-xl font-semibold text-[#17191C]">
              Published Dataset
            </h2>
          </div>

          <div className="mt-5 space-y-4">
            {DATASETS.map((ds) => (
              <article
                key={ds.zenodoDoi}
                className="card-lift rounded-2xl border border-[#E3E0D7] bg-[#F7F6F2] p-6"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-[#17191C] sm:text-xl">
                      {ds.title}
                    </h3>
                    <p className="mt-1.5 max-w-3xl text-sm text-[#464B54]">
                      {ds.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <a
                      href={ds.zenodoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 rounded-full bg-[#17191C] px-3.5 py-1.5 font-mono-code text-xs font-medium text-[#F7F6F2] hover:bg-[#2E333B]"
                    >
                      Zenodo
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <a
                      href={ds.kaggleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 rounded-full border border-[#17191C] bg-[#FFFFFF] px-3.5 py-1.5 font-mono-code text-xs font-medium text-[#17191C] hover:bg-[#17191C] hover:text-[#F7F6F2]"
                    >
                      Kaggle
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Compact Spec Line */}
                <p className="mt-3 font-mono-code text-xs text-[#525862]">
                  {ds.samples} samples · {ds.featuresCount} features · {ds.format} ·{" "}
                  {ds.timeSpan} · Sources: BPDB &amp; NASA IMERG
                </p>

                {/* Expandable Features & Citation */}
                <details className="group mt-4 border-t border-[#E3E0D7] pt-3">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-xs font-semibold text-[#17191C] hover:underline">
                    <span>Features ({ds.featuresCount}) &amp; Citation</span>
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                  </summary>

                  <div className="mt-3 space-y-3">
                    <div className="grid gap-x-6 gap-y-1 text-xs text-[#464B54] sm:grid-cols-2 lg:grid-cols-3">
                      {ds.features.map((feat) => (
                        <p key={feat.name}>
                          <span className="font-mono-code font-semibold text-[#17191C]">
                            {feat.name}:
                          </span>{" "}
                          {feat.description}
                        </p>
                      ))}
                    </div>

                    <p className="border-t border-[#E3E0D7] pt-2.5 text-xs text-[#525862]">
                      <strong className="text-[#17191C]">Applications:</strong>{" "}
                      {ds.applications.join(" · ")}
                    </p>

                    <p className="border-t border-[#E3E0D7] pt-2.5 text-xs text-[#525862]">
                      <strong className="text-[#17191C]">Cite:</strong> {ds.citation}{" "}
                      <a
                        href={ds.paperDoiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-code underline hover:text-[#17191C]"
                      >
                        DOI: {ds.paperDoi}
                      </a>
                    </p>
                  </div>
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
