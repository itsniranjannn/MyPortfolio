"use client";

import React, { useEffect, useRef } from "react";
import { LOADER_GREETINGS } from "@/data/portfolio";

const NS = "http://www.w3.org/2000/svg";

/**
 * Loading screen: threads shoot in from the corners, a red web spins out
 * from the centre, the greeting lands in the web, then cycles languages.
 * Calls onDone when finished (or skipped).
 */
export function WebLoader({ onDone }: { onDone: () => void }) {
  const webRef = useRef<SVGSVGElement>(null);
  const greetRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const web = webRef.current;
    const greet = greetRef.current;
    const word = wordRef.current;
    const burst = burstRef.current;
    if (!web || !greet || !word || !burst) return;

    let done = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      onDoneRef.current();
    };
    skipRef.current = finish;

    const el = (tag: string, attrs: Record<string, string | number>) => {
      const e = document.createElementNS(NS, tag) as SVGPathElement;
      for (const k in attrs) e.setAttribute(k, String(attrs[k]));
      web.appendChild(e);
      return e;
    };
    const draw = (p: SVGPathElement, dur: number, delay: number) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], {
        duration: dur, delay, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards",
      });
    };

    const W = window.innerWidth;
    const H = window.innerHeight;
    const cx = W / 2;
    const cy = H * 0.45;
    web.setAttribute("viewBox", `0 0 ${W} ${H}`);
    web.style.transformOrigin = `${cx}px ${cy}px`;
    const R = Math.hypot(W, H) * 0.62;
    const SPOKES = 12;
    const angles = Array.from({ length: SPOKES }, (_, i) => (i / SPOKES) * Math.PI * 2 + (Math.random() - 0.5) * 0.15);

    // threads shoot in from the four corners
    [[0, 0], [W, 0], [0, H], [W, H]].forEach(([x, y], i) => {
      const p = el("path", { stroke: "#ECECEC", "stroke-width": 2, "stroke-linecap": "round", d: `M${x} ${y} L${cx} ${cy}` });
      draw(p, 380, i * 70);
      p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 900, fill: "forwards" });
    });
    // red spokes burst out
    angles.forEach((a, i) => {
      const p = el("path", { stroke: "#E62429", "stroke-width": 2, "stroke-linecap": "round", fill: "none",
        d: `M${cx} ${cy} L${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R}` });
      draw(p, 600, 500 + i * 25);
    });
    // spiral rings woven inner to outer
    const rings = 9;
    for (let r = 1; r <= rings; r++) {
      const rad = (r / rings) ** 1.25 * R * 0.9;
      let d = "";
      angles.forEach((a, i) => {
        const b = angles[(i + 1) % SPOKES] + (i === SPOKES - 1 ? Math.PI * 2 : 0);
        const m = (a + b) / 2;
        const sag = rad * 0.82;
        d += (i === 0 ? `M${cx + Math.cos(a) * rad} ${cy + Math.sin(a) * rad}` : "") +
          ` Q${cx + Math.cos(m) * sag} ${cy + Math.sin(m) * sag} ${cx + Math.cos(b) * rad} ${cy + Math.sin(b) * rad}`;
      });
      const p = el("path", { stroke: "#c81e23", fill: "none", "stroke-linecap": "round",
        "stroke-width": Math.max(0.8, 2.2 - r * 0.15), opacity: 1 - r * 0.06, d });
      draw(p, 520, 900 + r * 90);
    }

    // greeting lands in the web
    later(() => {
      greet.classList.add("show");
      burst.classList.add("go");
      web.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.025)" }, { transform: "scale(.99)" }, { transform: "scale(1)" }],
        { duration: 450, easing: "ease-out" }
      );
    }, 1950);
    LOADER_GREETINGS.slice(1).forEach((g, i) =>
      later(() => {
        word.textContent = g.text;
        word.lang = g.lang;
        word.classList.remove("pop");
        void word.offsetWidth;
        word.classList.add("pop");
      }, 2500 + i * 280)
    );
    later(finish, 2500 + (LOADER_GREETINGS.length - 1) * 280 + 500);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      while (web.firstChild) web.removeChild(web.firstChild);
    };
  }, []);

  return (
    <div className="web-loader absolute inset-0 overflow-hidden">
      <div className="wl-pulse" />
      <svg ref={webRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />
      <div ref={burstRef} className="wl-burst" aria-hidden="true">SNAP!</div>
      <div ref={greetRef} className="wl-greet">
        <span className="wl-dot" aria-hidden="true" />
        <span ref={wordRef} className="wl-word" lang={LOADER_GREETINGS[0].lang}>
          {LOADER_GREETINGS[0].text}
        </span>
      </div>
      <button
        type="button"
        onClick={() => skipRef.current()}
        className="absolute bottom-6 right-6 font-label text-[11px] text-[#8B8B92] hover:text-[#ECECEC] transition-colors px-3 py-2 cursor-pointer"
      >
        Skip intro →
      </button>
    </div>
  );
}
