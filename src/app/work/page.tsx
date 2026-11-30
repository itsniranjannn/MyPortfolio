"use client";

import React, { useEffect, useState } from "react";
import { PROJECT_ZONES, PROJECTS, ProjectZone } from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioContext";
import { CurtainLink } from "@/components/CurtainLink";

export default function WorkIndexPage() {
  const { setActiveSection, setBgColor } = usePortfolio();
  const [filter, setFilter] = useState<"all" | ProjectZone>("all");

  useEffect(() => {
    setBgColor("#0B0B0D");
    setActiveSection({ number: "03", label: "Work" });
  }, [setActiveSection, setBgColor]);

  const visibleZones =
    filter === "all"
      ? PROJECT_ZONES
      : PROJECT_ZONES.filter((z) => z.id === filter);

  return (
    <main className="min-h-screen pt-32 pb-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 hairline-b">
          <div>
            <span className="font-comic text-2xl text-[#E62429] glitch block mb-2">
              ENGINEERING ARCHIVE ({PROJECTS.length} ISSUES)
            </span>
            <h1 className="font-display text-[clamp(44px,7vw,92px)] leading-[0.88] text-[#ECECEC]">
              ALL WORK ZONES
            </h1>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by zone"
          >
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`font-label text-[12px] px-4 py-2 transition-colors cursor-pointer ${
                filter === "all"
                  ? "bg-[#E62429] text-[#050505]"
                  : "bg-transparent text-[#8B8B92] hairline-all hover:text-[#ECECEC]"
              }`}
            >
              All Zones ({PROJECTS.length})
            </button>
            {PROJECT_ZONES.map((z) => {
              const count = PROJECTS.filter(
                (p) => p.zone === z.id || p.zones?.includes(z.id)
              ).length;
              const active = filter === z.id;
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setFilter(z.id)}
                  className={`font-label text-[12px] px-4 py-2 transition-colors cursor-pointer ${
                    active
                      ? "bg-[#E62429] text-[#050505]"
                      : "bg-transparent text-[#8B8B92] hairline-all hover:text-[#ECECEC]"
                  }`}
                >
                  {z.code} · {z.shortLabel} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Distinct Sections */}
        <div className="space-y-24 pt-14">
          {visibleZones.map((zone) => {
            const items = PROJECTS.filter(
              (p) => p.zone === zone.id || p.zones?.includes(zone.id)
            );
            return (
              <section key={zone.id} aria-labelledby={`zone-${zone.id}`}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 hairline-b mb-8">
                  <div>
                    <span className="font-comic text-2xl text-[#E62429] block mb-1">
                      SECTION {zone.code}
                    </span>
                    <h2
                      id={`zone-${zone.id}`}
                      className="font-display text-[clamp(34px,5vw,60px)] leading-[0.9] text-[#ECECEC]"
                    >
                      {zone.label}
                    </h2>
                  </div>
                  <p className="font-body text-[15px] text-[#8B8B92] max-w-[48ch]">
                    {zone.thesis}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {items.map((project) => (
                    <article
                      key={project.slug}
                      className="group bg-[#16161A]/60 hairline-all flex flex-col justify-between overflow-hidden hover:border-[#ECECEC]/40 transition-colors"
                    >
                      <div>
                        {project.previewImage && (
                          <CurtainLink
                            href={`/work/${project.slug}`}
                            className="block overflow-hidden bg-[#050505] aspect-video hairline-b"
                          >
                            <img
                              src={project.previewImage}
                              alt={`${project.title} preview`}
                              className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                            />
                          </CurtainLink>
                        )}

                        <div className="p-6">
                          <div className="flex items-center justify-between gap-3 mb-3">
                            <span className="font-comic text-2xl text-[#E62429]">
                              {project.issue}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="font-label text-[11px] text-[#8B8B92]">
                                {project.categoryLabel}
                              </span>
                              <span
                                className={`font-label text-[10px] px-2 py-0.5 ${
                                  project.status === "LIVE"
                                    ? "bg-[#E62429] text-[#050505]"
                                    : "hairline-all text-[#ECECEC]"
                                }`}
                              >
                                {project.status}
                              </span>
                            </div>
                          </div>

                          <CurtainLink href={`/work/${project.slug}`}>
                            <h3 className="font-display text-3xl sm:text-4xl text-[#ECECEC] group-hover:text-[#E62429] transition-colors mb-2">
                              {project.title}
                            </h3>
                          </CurtainLink>

                          <p className="font-body text-[15px] text-[#8B8B92] mb-4">
                            {project.coverSummary}
                          </p>

                          <p className="font-label text-[11px] text-[#ECECEC]/75">
                            {project.stack.join(" · ")}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 py-4 hairline-t flex flex-wrap items-center justify-between gap-4">
                        <CurtainLink
                          href={`/work/${project.slug}`}
                          className="font-label text-[12px] text-[#ECECEC] hover:text-[#E62429] transition-colors"
                        >
                          Read full issue →
                        </CurtainLink>

                        <div className="flex items-center gap-4">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="font-label text-[12px] text-[#E62429] hover:opacity-80 transition-opacity"
                            >
                              Live ↗
                            </a>
                          )}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-label text-[12px] text-[#8B8B92] hover:text-[#ECECEC] transition-colors"
                          >
                            GitHub ↗
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
