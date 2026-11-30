"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SITE } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

const ROLES = [
  "Developer",
  "Systems Builder",
  "Full-stack Engineer",
  "Flutter App Maker",
  "Extension Hacker",
];

function Typewriter({ reduced, start }: { reduced: boolean; start: boolean }) {
  const [text, setText] = useState(reduced ? ROLES[0] : "");

  useEffect(() => {
    if (reduced) {
      setText(ROLES[0]);
      return;
    }
    if (!start) return;
    let i = 0, n = 0, del = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = ROLES[i];
      n += del ? -1 : 1;
      setText(word.slice(0, n));
      let wait = del ? 40 : 85;
      if (!del && n === word.length) { del = true; wait = 1400; }
      else if (del && n === 0) { del = false; i = (i + 1) % ROLES.length; wait = 350; }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [reduced, start]);

  return (
    <p className="font-label text-[12px] md:text-[14px] text-[#E62429] h-5" aria-hidden="true">
      <span className="text-[#8B8B92]">&gt; </span>
      {text}
      <span className="caret" />
    </p>
  );
}

/**
 * Giant outlined name behind the portrait. Letters rise in once the loader
 * lifts, the two lines drift apart on scroll, and the name glitches into a
 * red/cyan "dimension split" every few seconds.
 */
export function HeroName() {
  const { reducedMotion, loaderDone } = usePortfolio();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [first, last] = SITE.name.toUpperCase().split(" ");

  useEffect(() => {
    if (reducedMotion || !loaderDone) return;
    const origin = document.getElementById("origin");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-letter",
        { yPercent: 110, opacity: 0, rotate: 6 },
        { yPercent: 0, opacity: 1, rotate: 0, duration: 1, ease: "power4.out", stagger: 0.05, delay: 0.15 }
      );
      const scrub = { trigger: origin, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-line-1", { xPercent: -12, ease: "none", scrollTrigger: scrub });
      gsap.to(".hero-line-2", { xPercent: 12, ease: "none", scrollTrigger: scrub });
    }, wrapRef);
    return () => ctx.revert();
  }, [reducedMotion, loaderDone]);

  const line = (word: string, cls: string) => (
    <div className={`${cls} flex justify-center overflow-hidden leading-[0.9]`}>
      {word.split("").map((c, i) => (
        <span
          key={i}
          className="hero-letter inline-block will-change-transform"
          style={reducedMotion ? undefined : { opacity: 0 }}
        >
          {c}
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="absolute inset-x-0 top-[11vh] z-0 flex flex-col items-center pointer-events-none select-none"
    >
      <div className="mb-3">
        <Typewriter reduced={reducedMotion} start={loaderDone} />
      </div>
      <div className={`font-display outline-text text-[clamp(56px,14vw,220px)] ${loaderDone && !reducedMotion ? "glitch" : ""}`}>
        {line(first, "hero-line-1")}
        {line(last, "hero-line-2")}
      </div>
    </div>
  );
}
