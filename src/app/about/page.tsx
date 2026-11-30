"use client";

import React, { useEffect } from "react";
import { ABOUT_STATEMENT, ABOUT_TIMELINE, SITE } from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioContext";
import { MaskPortrait } from "@/components/MaskPortrait";
import { CurtainLink } from "@/components/CurtainLink";

export default function AboutPage() {
  const { setActiveSection, setBgColor } = usePortfolio();

  useEffect(() => {
    setBgColor("#120707");
    setActiveSection({ number: "02", label: "About" });
  }, [setActiveSection, setBgColor]);

  return (
    <main className="min-h-screen pt-32 pb-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-start pb-16 hairline-b">
          <div>
            <span className="font-comic text-2xl text-[#E62429] block mb-3">
              THE STORY
            </span>
            <h1 className="font-display text-[clamp(42px,6.5vw,84px)] leading-[0.9] text-[#ECECEC] mb-8">
              {SITE.name}
              <span className="text-[#E62429]">.</span>
            </h1>

            <p className="font-body text-[#ECECEC] max-w-[58ch] mb-6">
              {ABOUT_STATEMENT}
            </p>
            <p className="font-body text-[#8B8B92] max-w-[58ch] mb-8">
              Based in Kathmandu, I build across web platforms, mobile apps
              (Flutter, Kotlin, Java), and Manifest V3 browser extensions. Every
              project is tested in daily use—focused on solving real problems
              cleanly without bloat or unnecessary trackers.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={SITE.resumeUrl}
                download="Niranjan_Katwal_CV.pdf"
                className="inline-flex items-center justify-center rounded-full bg-[#ECECEC] text-[#050505] font-label text-[13px] px-7 py-3.5 hover:bg-[#E62429] hover:text-[#ECECEC] transition-colors"
              >
                Download CV
              </a>
              <a
                href={SITE.gmailUrl}
                target="_blank"
                rel="noreferrer"
                className="font-label text-[13px] text-[#ECECEC] hover:text-[#E62429] transition-colors hairline-b pb-1"
              >
                {SITE.email}
              </a>
              <CurtainLink
                href="/contact"
                className="font-label text-[13px] text-[#8B8B92] hover:text-[#ECECEC] transition-colors hairline-b pb-1"
              >
                Send a message
              </CurtainLink>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative inline-block">
              <MaskPortrait compact />
              <img
                src="/signature.png"
                alt="Niranjan Katwal signature"
                className="absolute -bottom-8 -right-4 sm:-bottom-12 sm:-right-12 z-20 w-48 sm:w-72 h-auto select-none pointer-events-none"
                style={{
                  filter: "drop-shadow(0 2px 6px rgba(5, 5, 5, 0.85))",
                }}
              />
            </div>
          </div>
        </div>

        {/* Short timeline */}
        <section className="pt-14">
          <h2 className="font-label text-[13px] text-[#8B8B92] mb-6">
            Timeline
          </h2>
          <div className="divide-y divide-[rgba(236,236,236,0.14)]">
            {ABOUT_TIMELINE.map((item) => (
              <div
                key={item.year}
                className="py-7 grid grid-cols-1 md:grid-cols-[120px_1fr] gap-3 md:gap-8 items-baseline"
              >
                <span className="font-comic text-3xl text-[#E62429]">
                  {item.year}
                </span>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#ECECEC] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-[#8B8B92] max-w-[58ch]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
