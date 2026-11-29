"use client";

import React, { useEffect } from "react";
import { useParams } from "next/navigation";
import { PROJECT_ZONES, PROJECTS } from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioContext";
import { CurtainLink } from "@/components/CurtainLink";

export default function ProjectIssuePage() {
  const params = useParams<{ slug: string }>();
  const { setActiveSection, setBgColor } = usePortfolio();

  const index = PROJECTS.findIndex((p) => p.slug === params.slug);
  const project = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const nextProject = PROJECTS[(index >= 0 ? index + 1 : 1) % PROJECTS.length];
  const zoneMeta = PROJECT_ZONES.find((z) => z.id === project.zone);

  useEffect(() => {
    setBgColor("#0B0B0D");
    setActiveSection({
      number: project.issue.replace("#", ""),
      label: "Issue",
    });
  }, [project.issue, setActiveSection, setBgColor]);

  return (
    <main className="min-h-screen pt-32 pb-28 px-5 sm:px-8 md:px-12">
      <article className="max-w-5xl mx-auto">
        {/* Issue Cover */}
        <header className="pb-10 hairline-b">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <span className="font-comic text-3xl sm:text-4xl text-[#E62429]">
              ISSUE {project.issue}
            </span>
            <span className="font-label text-[13px] text-[#8B8B92]">
              {zoneMeta?.label} · {project.categoryLabel} · {project.year}
            </span>
          </div>

          <h1 className="font-display text-[clamp(44px,8vw,96px)] leading-[0.88] text-[#ECECEC] mb-6">
            {project.title}
          </h1>

          <p className="font-body text-[#ECECEC]/90 max-w-[58ch]">
            {project.coverSummary}
          </p>

          {project.previewImage && (
            <div className="mt-8 overflow-hidden bg-[#16161A] hairline-all">
              <img
                src={project.previewImage}
                alt={`${project.title} preview`}
                className="w-full h-auto max-h-[540px] object-cover object-top block"
              />
            </div>
          )}
        </header>

        {/* Issue Sections */}
        <div className="divide-y divide-[rgba(236,236,236,0.14)]">
          <section className="py-8 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4">
            <h2 className="font-label text-[13px] text-[#E62429]">Problem</h2>
            <p className="font-body text-[#ECECEC] max-w-[58ch]">
              {project.problem}
            </p>
          </section>

          <section className="py-8 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4">
            <h2 className="font-label text-[13px] text-[#E62429]">Role</h2>
            <p className="font-body text-[#ECECEC] max-w-[58ch]">
              {project.role}
            </p>
          </section>

          <section className="py-8 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4">
            <h2 className="font-label text-[13px] text-[#E62429]">Build</h2>
            <p className="font-body text-[#ECECEC] max-w-[58ch]">
              {project.build}
            </p>
          </section>

          <section className="py-8 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4">
            <h2 className="font-label text-[13px] text-[#E62429]">Outcome</h2>
            <p className="font-body text-[#ECECEC] max-w-[58ch]">
              {project.outcome}
            </p>
          </section>

          <section className="py-8 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4">
            <h2 className="font-label text-[13px] text-[#8B8B92]">Stack</h2>
            <p className="font-label text-[13px] text-[#ECECEC]">
              {project.stack.join(" · ")}
            </p>
          </section>
        </div>

        {/* Repository Screenshot Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="py-10 hairline-t">
            <h2 className="font-label text-[13px] text-[#E62429] mb-6">
              Repository Visuals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((item) => (
                <figure
                  key={item.src}
                  className="bg-[#16161A] hairline-all overflow-hidden"
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="w-full h-auto object-cover block"
                  />
                  <figcaption className="px-4 py-3 font-label text-[11px] text-[#8B8B92] hairline-t">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Links */}
        <div className="pt-8 pb-14 hairline-b hairline-t flex flex-wrap items-center gap-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#ECECEC] text-[#050505] font-label text-[13px] px-7 py-3.5 hover:bg-[#E62429] hover:text-[#ECECEC] transition-colors"
            >
              View live project
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-label text-[13px] text-[#ECECEC] hover:text-[#E62429] transition-colors hairline-b pb-1"
          >
            View on GitHub
          </a>
        </div>

        {/* Next Issue */}
        <div className="pt-12 flex items-center justify-between gap-4">
          <span className="font-label text-[13px] text-[#8B8B92]">
            Next issue
          </span>
          <CurtainLink
            href={`/work/${nextProject.slug}`}
            className="group flex items-baseline gap-4 hover:text-[#E62429] transition-colors"
          >
            <span className="font-comic text-2xl text-[#E62429]">
              {nextProject.issue}
            </span>
            <span className="font-display text-3xl sm:text-5xl">
              {nextProject.title} →
            </span>
          </CurtainLink>
        </div>
      </article>
    </main>
  );
}
