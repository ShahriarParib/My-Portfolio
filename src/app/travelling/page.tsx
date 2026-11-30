import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TravelGallery from "@/components/TravelGallery";

export const metadata: Metadata = {
  title: "Travelling",
  description:
    "Travel photo gallery across Bandarban, Sylhet (Sada Pathor, Jaflong, Ratargul), and Chattogram trails & beaches.",
};

export default function TravellingPage() {
  return (
    <div className="animate-fade-up">
      <PageHeader title="Travelling" />

      <section className="bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <TravelGallery />
        </div>
      </section>
    </div>
  );
}
