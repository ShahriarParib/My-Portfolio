import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { COMPETITIVE_PROGRAMMING, PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects & Competitive Programming",
  description:
    "GitHub projects (Superstore Sales DBMS, JavaFX Quiz App, C# Media Library) and Codeforces/LeetCode profiles.",
};

export default function ProjectsPage() {
  return (
    <div className="animate-fade-up">
      <PageHeader title="Projects & Competitive Programming" />

      {/* Projects */}
      <section className="border-b border-[#E3E0D7] bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#17191C]">Software Projects</h2>

          <div className="mt-5 grid gap-6 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-6"
              >
                <div>
                  <h3 className="text-lg font-semibold text-[#17191C]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#464B54]">
                    {project.bullets[0]}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EFECE6] pt-4">
                  <p className="font-mono-code text-xs text-[#5E646E]">
                    {project.tech.join(" · ")}
                  </p>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#17191C] px-4 py-2.5 text-xs font-semibold text-[#F7F6F2] transition-colors hover:bg-[#2C313A]"
                  >
                    View on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Programming */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="card-lift rounded-2xl border border-[#E3E0D7] bg-[#F7F6F2] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="font-mono-code text-xs uppercase tracking-widest text-[#9A6E2F]">
                  Competitive Programming
                </p>
                <p className="mt-1.5 text-xl font-semibold text-[#17191C]">
                  {COMPETITIVE_PROGRAMMING.totalSolved}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {COMPETITIVE_PROGRAMMING.platforms.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-xl border border-[#DCD8CE] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#17191C] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#17191C] hover:bg-[#17191C] hover:text-[#F7F6F2]"
                  >
                    <span>
                      {platform.name}:{" "}
                      <span className="font-mono-code text-[#9A6E2F] group-hover:text-[#D4A85F]">
                        {platform.handle}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
