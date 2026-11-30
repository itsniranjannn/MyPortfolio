"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ABOUT_STATEMENT,
  ARSENAL_ROWS,
  HERO_ROLES,
  PROJECT_ZONES,
  PROJECTS,
  ProjectIssue,
  ProjectZone,
  SITE,
} from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioContext";
import { MaskPortrait } from "@/components/MaskPortrait";
import { CurtainLink } from "@/components/CurtainLink";
import { HeroName } from "@/components/HeroName";
import { Magnetic } from "@/components/Magnetic";
import { WebStrands } from "@/components/WebStrands";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  { id: "origin", number: "01", label: "Origin", bg: "#050505" },
  { id: "about", number: "02", label: "About", bg: "#120707" },
  { id: "work", number: "03", label: "Work", bg: "#0B0B0D" },
  { id: "arsenal", number: "04", label: "Arsenal", bg: "#16161A" },
  { id: "contact", number: "05", label: "Contact", bg: "#E62429" },
] as const;

export default function HomePage() {
  const { setActiveSection, setBgColor, isRedBg, reducedMotion } =
    usePortfolio();

  const rootRef = useRef<HTMLDivElement>(null);
  const heroNameRef = useRef<HTMLHeadingElement>(null);
  const heroPortraitRef = useRef<HTMLDivElement>(null);
  const leftRoleRef = useRef<HTMLDivElement>(null);
  const rightRoleRef = useRef<HTMLDivElement>(null);
  const aboutWordsRef = useRef<HTMLSpanElement[]>([]);

  const [activeZone, setActiveZone] = useState<ProjectZone>("live-flagship");
  const [hoveredProject, setHoveredProject] = useState<ProjectIssue | null>(
    null
  );
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const words = ABOUT_STATEMENT.split(" ");
  const zoneProjects = PROJECTS.filter(
    (p) => p.zone === activeZone || p.zones?.includes(activeZone)
  );
  const currentZoneMeta =
    PROJECT_ZONES.find((z) => z.id === activeZone) ?? PROJECT_ZONES[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      SECTIONS.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 52%",
          end: "bottom 52%",
          onEnter: () => {
            setBgColor(sec.bg);
            setActiveSection({ number: sec.number, label: sec.label });
          },
          onEnterBack: () => {
            setBgColor(sec.bg);
            setActiveSection({ number: sec.number, label: sec.label });
          },
        });
      });

      if (reducedMotion) {
        aboutWordsRef.current.forEach((w) => {
          if (w) w.style.opacity = "1";
        });
        return;
      }

      if (heroPortraitRef.current) {
        gsap.to(heroPortraitRef.current, {
          scale: 0.8,
          y: 110,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: "#origin",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (leftRoleRef.current) {
        gsap.to(leftRoleRef.current, {
          x: -40,
          y: -50,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#origin",
            start: "top top",
            end: "75% top",
            scrub: true,
          },
        });
      }

      if (rightRoleRef.current) {
        gsap.to(rightRoleRef.current, {
          x: 40,
          y: -50,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#origin",
            start: "top top",
            end: "75% top",
            scrub: true,
          },
        });
      }

      // Work rows: hidden until the section scrolls in, then staggered up
      gsap.set("#work .work-row", { opacity: 0, y: 40 });
      ScrollTrigger.create({
        trigger: "#work",
        start: "top 60%",
        once: true,
        onEnter: () =>
          gsap.to("#work .work-row", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.09 }),
      });

      // Arsenal: giant words slide in from alternating sides
      gsap.utils.toArray<HTMLElement>("#arsenal .arsenal-row").forEach((row, i) => {
        gsap.from(row.querySelector("h3"), {
          xPercent: i % 2 === 0 ? -25 : 25, opacity: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 85%" },
        });
        gsap.from(row.querySelector("p"), {
          y: 20, opacity: 0, duration: 0.8, delay: 0.2, ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 85%" },
        });
      });

      // Arsenal words lean with scroll speed (velocity skew)
      const skewTo = gsap.quickTo("#arsenal h3", "skewX", { duration: 0.4, ease: "power3.out" });
      ScrollTrigger.create({
        trigger: "#arsenal",
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => skewTo(gsap.utils.clamp(-12, 12, self.getVelocity() / -250)),
      });

      // Contact heading: lines rise out of a mask
      gsap.from("#contact .contact-line", {
        yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.15,
        scrollTrigger: { trigger: "#contact", start: "top 55%" },
      });
      gsap.from("#contact .contact-cta", {
        y: 30, opacity: 0, duration: 0.8, delay: 0.5, ease: "power3.out",
        scrollTrigger: { trigger: "#contact", start: "top 55%" },
      });

      const wordEls = aboutWordsRef.current.filter(Boolean);
      if (wordEls.length > 0) {
        gsap.fromTo(
          wordEls,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top 65%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion, setActiveSection, setBgColor]);

  // Re-stagger rows whenever the zone tab changes (skip the first render)
  const firstZoneRender = useRef(true);
  useEffect(() => {
    if (firstZoneRender.current) {
      firstZoneRender.current = false;
      return;
    }
    if (reducedMotion) return;
    gsap.fromTo(
      "#work .work-row",
      { opacity: 0, y: 30, x: -20 },
      { opacity: 1, y: 0, x: 0, duration: 0.6, ease: "power3.out", stagger: 0.07 }
    );
  }, [activeZone, reducedMotion]);

  const handleWorkMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <main ref={rootRef} className="relative">
      {/* STEP 1: ORIGIN (HERO) */}
      <section
        id="origin"
        className="relative min-h-screen flex flex-col justify-end pt-24 pb-0 px-4 sm:px-8 md:px-12 overflow-hidden"
      >
        <HeroName />
        <h1 ref={heroNameRef} className="sr-only">
          {SITE.name}
        </h1>

        <div className="relative z-10 grid grid-cols-1 min-[860px]:grid-cols-3 gap-6 sm:gap-8 items-end">
          <div
            ref={heroPortraitRef}
            className="relative z-10 order-1 min-[860px]:order-2 flex justify-center self-end origin-bottom will-change-transform"
          >
            <MaskPortrait />
          </div>

          <div
            ref={leftRoleRef}
            className="order-2 min-[860px]:order-1 max-w-[36ch] min-[860px]:self-center min-[860px]:pb-16 will-change-transform"
          >
            <p className="inline-block font-body text-[12px] sm:text-[13px] text-[#ECECEC]/80 tracking-wide border-l-2 border-[#E62429] pl-2.5 mb-4">
              अभयं सत्त्वसंशुद्धिः।
            </p>
            <h2 className="font-label text-[12px] sm:text-[13px] md:text-[14px] text-[#ECECEC] mb-2">
              {HERO_ROLES.left.title}
            </h2>
            <p className="font-body text-[15px] sm:text-[17px] text-[#8B8B92]">
              {HERO_ROLES.left.description}
            </p>
          </div>

          <div
            ref={rightRoleRef}
            className="order-3 min-[860px]:order-3 max-w-[36ch] min-[860px]:ml-auto min-[860px]:text-right min-[860px]:self-center min-[860px]:pb-16 pb-20 will-change-transform"
          >
            <h2 className="font-label text-[12px] sm:text-[13px] md:text-[14px] text-[#ECECEC] mb-2">
              {HERO_ROLES.right.title}
            </h2>
            <p className="font-body text-[15px] sm:text-[17px] text-[#8B8B92]">
              {HERO_ROLES.right.description}
            </p>
          </div>
        </div>
      </section>

      {/* STEP 2: ABOUT (DEEP RED-BLACK) */}
      <section
        id="about"
        className="min-h-screen flex items-center px-5 sm:px-8 md:px-12 py-28"
      >
        <div className="max-w-5xl mx-auto w-full">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="w-6 h-[2px] bg-[#E62429]" />
            <p className="font-body text-[14px] text-[#ECECEC]/85 tracking-wider">
              मौनं सर्वार्थसाधनम्।
            </p>
          </div>
          <p className="font-display text-[clamp(32px,5.2vw,60px)] leading-[1.04] tracking-[-0.015em]">
            {words.map((word, i) => (
              <span
                key={`${word}-${i}`}
                ref={(el) => {
                  if (el) aboutWordsRef.current[i] = el;
                }}
                className="inline-block mr-[0.26em] opacity-15"
              >
                {word}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* STEP 3: WORK ZONE (INK BLACK) — 5 Dedicated Engineering Zones */}
      <section
        id="work"
        onMouseMove={handleWorkMouseMove}
        onMouseLeave={() => setHoveredProject(null)}
        className="min-h-screen flex flex-col justify-center px-5 sm:px-8 md:px-12 py-28 relative"
      >
        <div className="max-w-6xl mx-auto w-full">
          {/* Zone Switcher Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 hairline-b">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-1.5">
                <span className="font-comic text-xl text-[#E62429] glitch">
                  ZONE {currentZoneMeta.code} / 05
                </span>
                <span className="font-body text-[13px] text-[#ECECEC]/80 tracking-wide border-l-2 border-[#E62429] pl-2.5">
                  कर्मण्येवाधिकारस्ते।
                </span>
              </div>
              <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-[0.9] text-[#ECECEC]">
                {currentZoneMeta.label}
              </h2>
              <p className="font-body text-[15px] text-[#8B8B92] mt-2 max-w-[56ch]">
                {currentZoneMeta.thesis}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Project zones"
            >
              {PROJECT_ZONES.map((z) => {
                const count = PROJECTS.filter(
                  (p) => p.zone === z.id || p.zones?.includes(z.id)
                ).length;
                const active = activeZone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveZone(z.id);
                      setHoveredProject(null);
                    }}
                    className={`font-label text-[11px] sm:text-[12px] px-3.5 py-2 transition-colors cursor-pointer ${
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

          {/* Active Zone Project Rows */}
          <div className="divide-y divide-[rgba(236,236,236,0.14)]">
            {zoneProjects.map((project) => (
              <div
                key={project.slug}
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                className="work-row group grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] md:grid-cols-[72px_1fr_200px_140px] items-center gap-3 sm:gap-6 py-5 sm:py-7 px-1 transition-all duration-300 ease-out md:hover:bg-[#ECECEC] md:hover:text-[#050505] md:hover:px-6"
              >
                <span className="font-comic text-2xl sm:text-3xl text-[#E62429]">
                  {project.issue}
                </span>

                <CurtainLink
                  href={`/work/${project.slug}`}
                  className="block min-w-0"
                >
                  <span className="font-display text-[clamp(26px,4vw,54px)] leading-[0.95] tracking-[-0.02em] text-[#ECECEC] md:group-hover:text-[#050505] transition-colors block">
                    {project.title}
                  </span>
                  <span className="font-body text-[13px] sm:text-[14px] text-[#8B8B92] md:group-hover:text-[#050505]/80 mt-1 block truncate max-w-[54ch]">
                    {project.coverSummary}
                  </span>
                </CurtainLink>

                <span className="hidden md:block font-label text-[12px] text-[#8B8B92] md:group-hover:text-[#050505] transition-colors">
                  {project.categoryLabel}
                </span>

                <div className="col-span-2 sm:col-span-1 flex items-center justify-end gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-label text-[11px] px-2.5 py-1 bg-[#E62429] text-[#050505] hover:opacity-85 transition-opacity"
                    >
                      LIVE ↗
                    </a>
                  )}
                  <CurtainLink
                    href={`/work/${project.slug}`}
                    className="font-label text-[12px] text-[#8B8B92] md:group-hover:text-[#050505] transition-colors"
                  >
                    {project.status === "LIVE" ? "ISSUE →" : `${project.status} →`}
                  </CurtainLink>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-[12px] text-[#8B8B92]">
              Showing {zoneProjects.length} of {PROJECTS.length} repositories
            </span>
            <CurtainLink
              href="/work"
              className="font-label text-[13px] text-[#ECECEC] hover:text-[#E62429] transition-colors hairline-b pb-1"
            >
              Explore full 5-zone archive ({PROJECTS.length}) →
            </CurtainLink>
          </div>
        </div>

        {/* Cursor-following preview card with real repo screenshot */}
        {hoveredProject && (
          <div
            className="hidden md:block fixed z-50 pointer-events-none w-80 bg-[#16161A] text-[#ECECEC] p-4 hairline-all shadow-2xl"
            style={{
              left: `${cursorPos.x + 22}px`,
              top: `${cursorPos.y + 22}px`,
              // 3D tilt that leans with the cursor's position on screen
              transform: reducedMotion
                ? undefined
                : `perspective(700px) rotateY(${(cursorPos.x / (typeof window !== "undefined" ? window.innerWidth : 1) - 0.5) * -24}deg) rotateX(${(cursorPos.y / (typeof window !== "undefined" ? window.innerHeight : 1) - 0.5) * 16}deg)`,
            }}
            aria-hidden="true"
          >
            <span className="absolute -top-1.5 -right-1.5 h-3 w-3 rounded-full bg-[#E62429]" />
            {hoveredProject.previewImage && (
              <div className="mb-3 overflow-hidden bg-[#050505] hairline-all aspect-video">
                <img
                  src={hoveredProject.previewImage}
                  alt=""
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}
            <div className="flex items-baseline justify-between gap-2 mb-1">
              <span className="font-comic text-2xl text-[#E62429] leading-none">
                ISSUE {hoveredProject.issue}
              </span>
              <span className="font-label text-[11px] text-[#ECECEC]">
                {hoveredProject.status}
              </span>
            </div>
            <div className="font-comic text-xl tracking-wide text-[#ECECEC] mb-1.5">
              {hoveredProject.title}
            </div>
            <p className="font-body text-[13px] leading-snug text-[#8B8B92] mb-2">
              {hoveredProject.coverSummary}
            </p>
            <div className="font-label text-[10px] text-[#8B8B92]">
              {hoveredProject.stack.slice(0, 4).join(" · ")}
            </div>
          </div>
        )}
      </section>

      {/* STEP 4: ARSENAL (GRAPHITE) */}
      <section
        id="arsenal"
        className="min-h-screen flex flex-col justify-center px-5 sm:px-8 md:px-12 py-28"
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="pb-4 hairline-b flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-label text-[13px] md:text-[14px] text-[#8B8B92]">
              Core stack & craft
            </span>
            <span className="font-body text-[13px] text-[#ECECEC]/80 tracking-wide border-r-2 border-[#E62429] pr-2.5">
              उद्धरेदात्मनात्मानम्।
            </span>
          </div>

          <div className="divide-y divide-[rgba(236,236,236,0.14)]">
            {ARSENAL_ROWS.map((row) => (
              <div
                key={row.area}
                className="arsenal-row overflow-hidden py-7 sm:py-9 flex flex-col md:flex-row md:items-baseline justify-between gap-3 md:gap-8"
              >
                <h3 className="font-display text-[clamp(42px,6vw,84px)] leading-[0.9] text-[#ECECEC]">
                  {row.area}
                </h3>
                <p className="font-label text-[13px] md:text-[14px] text-[#8B8B92] md:text-right">
                  {row.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEP 5: CONTACT (FULL SPIDER RED) */}
      <section
        id="contact"
        className="relative overflow-hidden min-h-screen flex flex-col justify-between px-5 sm:px-8 md:px-12 pt-28 pb-24"
      >
        <WebStrands />
        <div className="relative max-w-6xl mx-auto w-full my-auto">
          <p
            className={`inline-block font-body text-[14px] tracking-wider border-l-2 pl-3 mb-5 transition-colors duration-500 ${
              isRedBg
                ? "text-[#050505]/85 border-[#050505]"
                : "text-[#8B8B92] border-[#E62429]"
            }`}
          >
            न दैन्यं न पलायनम्।
          </p>
          <h2
            className={`font-display glitch text-[clamp(48px,9vw,124px)] leading-[0.88] mb-10 transition-colors duration-500 ${
              isRedBg ? "text-[#050505]" : "text-[#ECECEC]"
            }`}
          >
            <span className="block overflow-hidden py-[0.06em] -my-[0.06em]">
              <span className="contact-line block">Let&apos;s build</span>
            </span>
            <span className="block overflow-hidden py-[0.06em] -my-[0.06em]">
              <span className="contact-line block">something.</span>
            </span>
          </h2>

          <div className="contact-cta flex flex-wrap items-center gap-6">
            <Magnetic>
              <CurtainLink
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#050505] text-[#ECECEC] font-label text-[13px] md:text-[14px] px-8 py-4 hover:bg-[#16161A] transition-colors"
              >
                Send a message
              </CurtainLink>
            </Magnetic>

            <CurtainLink
              href="/about"
              className={`font-label text-[13px] md:text-[14px] border-b pb-1 transition-colors ${
                isRedBg
                  ? "text-[#050505] border-[#050505]/40 hover:border-[#050505] link-underline"
                  : "text-[#ECECEC] border-[#ECECEC]/40"
              }`}
            >
              Read full story
            </CurtainLink>
          </div>
        </div>

        <footer
          className={`max-w-6xl mx-auto w-full pt-8 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-label text-[13px] ${
            isRedBg
              ? "border-[#050505]/25 text-[#050505]"
              : "border-[rgba(236,236,236,0.14)] text-[#8B8B92]"
          }`}
        >
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-70 transition-opacity"
            >
              GitHub
            </a>
            <a
              href={SITE.resumeUrl}
              download="Niranjan_Katwal_CV.pdf"
              className="hover:opacity-70 transition-opacity"
            >
              Resume / CV
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span>
              © {SITE.copyrightYear} {SITE.shortName}
            </span>
            <img
              src="/signature.png"
              alt="Niranjan Katwal signature"
              className="h-11 w-auto select-none pointer-events-none"
              style={{
                filter: isRedBg ? "brightness(0)" : "none",
              }}
            />
          </div>
        </footer>
      </section>
    </main>
  );
}
