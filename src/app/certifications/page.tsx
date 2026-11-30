import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CertificationsGallery from "@/components/CertificationsGallery";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Certifications from Microsoft, LinkedIn Learning, Sololearn, and Bangladesh Computer Society.",
};

export default function CertificationsPage() {
  return (
    <div className="animate-fade-up">
      <PageHeader title="Certifications" />

      <section className="bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <CertificationsGallery />
        </div>
      </section>
    </div>
  );
}
