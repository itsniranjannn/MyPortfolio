"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { usePortfolio } from "./PortfolioContext";

/** Wrapper that pulls its child toward the cursor and springs back. */
export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = usePortfolio();

  const move = (e: React.PointerEvent) => {
    if (reducedMotion || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
      duration: 0.4,
      ease: "power3.out",
    });
  };
  const leave = () => {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.4)" });
  };

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className="inline-block">
      {children}
    </div>
  );
}
