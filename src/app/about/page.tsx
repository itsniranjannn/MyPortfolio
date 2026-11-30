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
    <main className="min-h-screen pt-28 pb-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Centered Sanskrit Sloka Accent */}
        <div className="flex flex-col items-center text-center mb-10">
          <span className="inline-block w-12 h-[2px] bg-[#E62429] mb-3" />
          <p className="font-body text-[15px] sm:text-[16px] text-[#ECECEC]/90 tracking-wider">
            अभयं सत्त्वसंशुद्धिः।
          </p>
        </div>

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

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={SITE.resumeUrl}
                download="Niranjan_Katwal_CV.pdf"
                className="inline-flex items-center justify-center rounded-full bg-[#ECECEC] text-[#050505] font-label text-[12px] sm:text-[13px] px-7 py-3.5 hover:bg-[#E62429] hover:text-[#ECECEC] transition-colors"
              >
                Download CV
              </a>
              <CurtainLink
                href="/contact"
                className="inline-flex items-center justify-center rounded-full hairline-all text-[#ECECEC] font-label text-[12px] sm:text-[13px] px-7 py-3.5 hover:bg-[#ECECEC] hover:text-[#050505] transition-colors"
              >
                Send a message
              </CurtainLink>
              <a
                href={SITE.gmailUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full hairline-all text-[#8B8B92] font-label text-[11px] sm:text-[12px] px-5 py-3.5 hover:text-[#ECECEC] hover:border-[#E62429] transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E62429]" />
                {SITE.email}
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative inline-block">
              <MaskPortrait compact />
              <img
                src="/signature.png"
                alt="Niranjan Katwal signature"
                className="absolute -bottom-5 -right-3 sm:-bottom-7 sm:-right-6 z-20 w-32 sm:w-40 h-auto select-none pointer-events-none"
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
