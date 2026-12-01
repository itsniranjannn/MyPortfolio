"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { SITE } from "@/data/portfolio";
import { CurtainLink } from "./CurtainLink";
import { usePortfolio } from "./PortfolioContext";

function formatKathmanduTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "00:00";
  }
}

export function FixedChrome() {
  const { activeSection, isRedBg, loaderDone, reducedMotion } = usePortfolio();
  const [ktmTime, setKtmTime] = useState<string>("");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const spiderRef = React.useRef<HTMLImageElement>(null);

  // Kathmandu time updates every 30 seconds
  useEffect(() => {
    setKtmTime(formatKathmanduTime());
    const id = setInterval(() => {
      setKtmTime(formatKathmanduTime());
    }, 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const spider = spiderRef.current;
    if (reducedMotion || !spider) return;

    const rotateTo = gsap.quickTo(spider, "rotation", {
      duration: 0.3,
      ease: "power3.out",
    });
    let previousY = window.scrollY;
    let previousTime = performance.now();
    let resetTimer: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      const now = performance.now();
      const elapsed = Math.max(now - previousTime, 1);
      const velocity = (window.scrollY - previousY) / elapsed;
      rotateTo(gsap.utils.clamp(-5, 5, velocity * 5));
      previousY = window.scrollY;
      previousTime = now;

      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => rotateTo(0), 120);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (resetTimer) clearTimeout(resetTimer);
      gsap.killTweensOf(spider);
    };
  }, [reducedMotion]);

  // Scroll progress for the right-edge red web thread
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* Top navigation — switches cleanly for crisp contrast on every background */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-8 md:px-16 py-4 sm:py-5 pointer-events-none transition-colors duration-500 ${
          isRedBg ? "text-[#050505]" : "text-[#ECECEC]"
        }`}
      >
        <CurtainLink
          href="/"
          className="font-label text-[11px] sm:text-[13px] md:text-[14px] whitespace-nowrap pointer-events-auto hover:opacity-75 transition-opacity"
        >
          {SITE.shortName}
        </CurtainLink>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-3 sm:gap-8 pointer-events-auto"
        >
          <CurtainLink
            href="/work"
            className="font-label text-[11px] sm:text-[13px] md:text-[14px] hover:opacity-75 transition-opacity"
          >
            Work
          </CurtainLink>
          <CurtainLink
            href="/#arsenal"
            className="font-label text-[11px] sm:text-[13px] md:text-[14px] hover:opacity-75 transition-opacity"
          >
            Arsenal
          </CurtainLink>
          <CurtainLink
            href="/contact"
            className="font-label text-[11px] sm:text-[13px] md:text-[14px] hover:opacity-75 transition-opacity"
          >
            Contact
          </CurtainLink>
        </nav>
      </header>

      {/* Bottom-left section label */}
      <div
        className="fixed bottom-4 left-4 sm:bottom-5 sm:left-8 md:left-12 z-40 pointer-events-none flex items-baseline gap-2.5"
        aria-live="polite"
      >
        <span
          className={`font-comic text-xl leading-none transition-colors duration-500 ${
            isRedBg ? "text-[#050505]" : "text-[#E62429]"
          }`}
        >
          {activeSection.number}
        </span>
        <span
          className={`font-label text-[13px] transition-colors duration-500 ${
            isRedBg ? "text-[#050505]" : "text-[#ECECEC]"
          }`}
        >
          {activeSection.label}
        </span>
      </div>

      {/* Bottom-right live Kathmandu time (desktop only) */}
      <div
        className={`fixed bottom-5 right-8 md:right-12 z-40 hidden md:flex items-center gap-2 pointer-events-none font-label text-[13px] transition-colors duration-500 ${
          isRedBg ? "text-[#050505]" : "text-[#8B8B92]"
        }`}
      >
        <span>Kathmandu</span>
        <span aria-hidden="true">·</span>
        <span className={isRedBg ? "text-[#050505]" : "text-[#ECECEC]"}>
          {ktmTime || "--:--"}
        </span>
      </div>

      {/* Right-edge red web thread starting from midpoint of corner web aside Contact (desktop only) */}
      <div
        className="fixed top-7 right-5 md:right-6 bottom-16 z-40 hidden md:block w-[2px] pointer-events-none"
        aria-hidden="true"
      >
        {/* Corner web thwips into top-right corner right as home page is revealed */}
        <motion.img
          src="/corner-web.png"
          alt=""
          initial={
            reducedMotion
              ? { opacity: 0.85, scale: 1, x: 0, y: 0, rotate: 0 }
              : { opacity: 0, scale: 0.2, x: -90, y: 70, rotate: -25 }
          }
          animate={
            loaderDone || reducedMotion
              ? { opacity: 0.85, scale: 1, x: 0, y: 0, rotate: 0 }
              : { opacity: 0, scale: 0.2, x: -90, y: 70, rotate: -25 }
          }
          transition={{
            type: "spring",
            stiffness: 280,
            damping: 18,
            mass: 0.7,
          }}
          className="absolute -top-[22px] -left-[21px] w-11 max-w-none h-auto select-none"
          style={{
            filter: isRedBg ? "brightness(0)" : "none",
          }}
        />

        <div
          className={`w-full origin-top relative transition-opacity duration-200 ${
            scrollProgress > 0.01 ? "opacity-100" : "opacity-0"
          }`}
          style={{
            height: `${scrollProgress * 100}%`,
            backgroundColor: isRedBg ? "#050505" : "#E62429",
            transition: "background-color 0.5s ease, opacity 0.2s ease",
          }}
        >
          <img
            ref={spiderRef}
            src="/spider-logo.png"
            alt=""
            className="absolute -bottom-[26px] -left-[13px] w-7 max-w-none h-auto select-none"
            style={{
              filter: isRedBg ? "brightness(0)" : "none",
              transformOrigin: "50% 0%",
            }}
          />
        </div>
      </div>
    </>
  );
}
