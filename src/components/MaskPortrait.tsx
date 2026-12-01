"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePortfolio } from "./PortfolioContext";

export function MaskPortrait({ compact = false }: { compact?: boolean }) {
  const { reducedMotion } = usePortfolio();
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const tiltXRef = useRef<((value: number) => void) | null>(null);
  const tiltYRef = useRef<((value: number) => void) | null>(null);
  const [hovered, setHovered] = useState(false);
  const [toggled, setToggled] = useState(false);
  const [coords, setCoords] = useState({ x: "50%", y: "40%" });

  const isActive = hovered || toggled;
  const radius = toggled ? "160px" : hovered ? "95px" : "0px";
  const spotlightSize = toggled ? 320 : hovered ? 190 : 0;

  useEffect(() => {
    if (reducedMotion || !portraitRef.current) return;
    tiltXRef.current = gsap.quickTo(portraitRef.current, "rotationX", {
      duration: 0.45,
      ease: "power3.out",
    });
    tiltYRef.current = gsap.quickTo(portraitRef.current, "rotationY", {
      duration: 0.45,
      ease: "power3.out",
    });

    return () => {
      if (portraitRef.current) gsap.killTweensOf(portraitRef.current);
      tiltXRef.current = null;
      tiltYRef.current = null;
    };
  }, [reducedMotion]);

  const updateCoords = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    setCoords({ x: `${x}px`, y: `${y}px` });
    if ("pointerType" in e && e.pointerType === "mouse" && !reducedMotion) {
      const horizontal = (x / rect.width - 0.5) * 6;
      const vertical = (y / rect.height - 0.5) * 6;
      tiltXRef.current?.(-vertical);
      tiltYRef.current?.(horizontal);
    }
  };

  const resetTilt = () => {
    setHovered(false);
    tiltXRef.current?.(0);
    tiltYRef.current?.(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setToggled((prev) => !prev);
    }
  };

  return (
    <div className="flex flex-col items-center justify-end h-full">
      <div
        ref={containerRef}
        data-no-custom-cursor="true"
        role="button"
        tabIndex={0}
        aria-pressed={isActive}
        aria-label="Portrait of Niranjan Katwal. Move cursor over the portrait to reveal a circular section of the Spider-Man suit underneath."
        onPointerEnter={(e) => {
          updateCoords(e);
          if (e.pointerType === "mouse") setHovered(true);
        }}
        onPointerMove={updateCoords}
        onPointerLeave={resetTilt}
        style={{ perspective: "900px" }}
        onClick={(e) => {
          updateCoords(e);
          setToggled((prev) => !prev);
        }}
        onKeyDown={handleKeyDown}
        className={`relative overflow-visible cursor-crosshair select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E62429] ${
          compact
            ? "w-[220px] h-[220px] sm:w-[280px] sm:h-[280px]"
            : "h-[44vh] sm:h-[62vh] md:h-[74vh] lg:h-[80vh] aspect-square max-w-[88vw]"
        }`}
      >
        {/* Base Layer: User Portrait with 20px white silhouette border */}
        <div
          ref={portraitRef}
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          <img
            src="/portrait.png"
            alt="Niranjan Katwal"
            className={`w-full h-full object-contain object-bottom block pointer-events-none ${
              reducedMotion ? "" : "portrait-glitch"
            }`}
          />

          {/* Spotlight Reveal Layer: Shows small circular section of Spider-Man under cursor */}
          <img
            src="/spiderman.png"
            alt=""
            aria-hidden="true"
            className={`spotlight-reveal absolute inset-0 z-10 w-full h-full object-contain object-bottom block pointer-events-none ${
              reducedMotion ? "!transition-none" : ""
            }`}
            style={
              {
                "--spotlight-r": radius,
                "--spotlight-x": coords.x,
                "--spotlight-y": coords.y,
              } as React.CSSProperties
            }
          />
        </div>
      </div>
    </div>
  );
}
