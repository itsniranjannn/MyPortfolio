"use client";

import React, { useEffect } from "react";
import { usePortfolio } from "@/components/PortfolioContext";
import { CurtainLink } from "@/components/CurtainLink";

/** 404: a snapped web strand swings in the dark. */
export default function NotFound() {
  const { setActiveSection, setBgColor } = usePortfolio();

  useEffect(() => {
    setBgColor("#050505");
    setActiveSection({ number: "404", label: "Lost" });
  }, [setActiveSection, setBgColor]);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start px-5 pb-16 overflow-hidden text-center">
      {/* the 404 hangs from a web thread and swings like a pendulum */}
      <div className="nf-swing flex flex-col items-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 400"
          preserveAspectRatio="none"
          className="h-[22vh] w-[120px]"
          fill="none"
          stroke="#ECECEC"
          strokeLinecap="round"
        >
          <path d="M60 0 L60 400" strokeWidth="1.6" className="nf-draw" />
        </svg>
        {/* web splat where the thread grabs the number */}
        <svg aria-hidden="true" viewBox="0 0 100 60" className="w-28 -mb-10 relative z-10" fill="none" stroke="#ECECEC" strokeLinecap="round">
          <path d="M50 4 L50 40 M50 40 L18 56 M50 40 L82 56 M50 40 L30 58 M50 40 L70 58" strokeWidth="1.6" />
          <path d="M37 47 Q50 42 63 47 M27 52 Q50 44 73 52" strokeWidth="1.2" stroke="#E62429" />
        </svg>
        <h1 className="font-display glitch text-[clamp(120px,30vw,340px)] leading-none text-[#ECECEC]">
          404
        </h1>
      </div>
      <p className="font-comic text-3xl sm:text-4xl text-[#E62429] -mt-2 mb-3">
        This page swung away.
      </p>
      <p className="font-body text-[#8B8B92] max-w-[42ch] mb-10">
        The thread snapped somewhere between here and there. Let&apos;s get you back to solid ground.
      </p>
      <CurtainLink
        href="/"
        className="inline-flex items-center justify-center rounded-full bg-[#E62429] text-[#050505] font-label text-[13px] px-8 py-4 hover:bg-[#ECECEC] transition-colors"
      >
        Swing back home
      </CurtainLink>
    </main>
  );
}
