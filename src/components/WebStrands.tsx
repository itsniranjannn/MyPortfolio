"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { usePortfolio } from "./PortfolioContext";

/** Corner web that draws itself when the contact section scrolls in. */
export function WebStrands() {
  const ref = useRef<SVGSVGElement>(null);
  const { reducedMotion } = usePortfolio();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const contact = document.getElementById("contact");
    const ctx = gsap.context(() => {
      const paths = gsap.utils.toArray<SVGPathElement>("path");
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.6,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: { trigger: contact, start: "top 50%" },
      });
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion]);

  const spokes = Array.from({ length: 8 }, (_, i) => {
    const a = ((i / 7) * Math.PI) / 2;
    return `M0 0 L${(Math.cos(a) * 420).toFixed(1)} ${(Math.sin(a) * 420).toFixed(1)}`;
  });
  const rings = [60, 120, 190, 270, 360].map((r) => `M${r} 0 A${r} ${r} 0 0 1 0 ${r}`);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 420 420"
      className="absolute top-0 right-0 w-[min(60vw,520px)] opacity-40 pointer-events-none"
      fill="none"
      stroke="#050505"
      strokeWidth="1.2"
      style={{ transform: "scaleX(-1)" }}
    >
      {spokes.map((d, i) => <path key={`s${i}`} d={d} />)}
      {rings.map((d, i) => <path key={`r${i}`} d={d} />)}
    </svg>
  );
}
