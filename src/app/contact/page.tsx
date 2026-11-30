import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Al Shahriar Hossain via email, phone, or message.",
};

export default function ContactPage() {
  return (
    <div className="animate-fade-up">
      <PageHeader title="Contact" />

      <section className="bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="card-lift flex h-full flex-col justify-between rounded-3xl border border-[#E3E0D7] bg-[#FFFFFF] p-6 sm:p-8">
                <div>
                  <h2 className="text-xl font-semibold text-[#17191C]">
                    {PROFILE.fullName}
                  </h2>
                  <p className="mt-1 font-mono-code text-xs text-[#686E78]">
                    {PROFILE.headlineResearch}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-[#EFECE6] pt-6 text-sm">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-3 rounded-xl border border-[#E3E0D7] bg-[#F7F6F2] p-3.5 text-[#17191C] transition-colors hover:border-[#17191C]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#9A6E2F]" />
                      <span className="break-all font-medium">{PROFILE.email}</span>
                    </a>

                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="flex items-center gap-3 rounded-xl border border-[#E3E0D7] bg-[#F7F6F2] p-3.5 text-[#17191C] transition-colors hover:border-[#17191C]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#9A6E2F]" />
                      <span className="font-medium">{PROFILE.phone}</span>
                    </a>

                    <div className="flex items-center gap-3 rounded-xl border border-[#E3E0D7] bg-[#F7F6F2] p-3.5 text-[#17191C]">
                      <MapPin className="h-4 w-4 shrink-0 text-[#9A6E2F]" />
                      <span className="font-medium">{PROFILE.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
