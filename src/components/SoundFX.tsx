"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Optional UI sounds, off by default. Synthesized with Web Audio (no files):
 * a soft "zip" on clicks and a tiny tick when hovering links/buttons.
 * The choice is remembered per browser.
 */
export function SoundFX() {
  const [on, setOn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const lastTick = useRef(0);

  useEffect(() => {
    try {
      setOn(localStorage.getItem("sfx") === "on");
    } catch {}
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!on) return;
    const ac = (ctxRef.current ??= new AudioContext());

    const zip = () => {
      const t = ac.currentTime;
      const len = 0.16;
      const buf = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const src = ac.createBufferSource();
      src.buffer = buf;
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 6;
      bp.frequency.setValueAtTime(900, t);
      bp.frequency.exponentialRampToValueAtTime(4200, t + len);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      src.connect(bp).connect(g).connect(ac.destination);
      src.start(t);
    };
    const tick = () => {
      const now = performance.now();
      if (now - lastTick.current < 60) return;
      lastTick.current = now;
      const t = ac.currentTime;
      const o = ac.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(1800, t);
      o.frequency.exponentialRampToValueAtTime(900, t + 0.04);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.05, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      o.connect(g).connect(ac.destination);
      o.start(t);
      o.stop(t + 0.06);
    };

    const onClick = () => {
      if (ac.state === "suspended") ac.resume();
      zip();
    };
    const onOver = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("a,button");
      const from = (e.relatedTarget as HTMLElement | null)?.closest?.("a,button");
      if (el && el !== from) tick();
    };
    window.addEventListener("click", onClick);
    window.addEventListener("pointerover", onOver);
    return () => {
      window.removeEventListener("click", onClick);
      window.removeEventListener("pointerover", onOver);
    };
  }, [on]);

  const toggle = () => {
    const next = !on;
    setOn(next);
    try {
      localStorage.setItem("sfx", next ? "on" : "off");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-2 font-label text-[11px] text-[#8B8B92] hover:text-[#ECECEC] transition-all duration-300 px-3 py-1.5 cursor-pointer mix-blend-difference ${
        scrolled
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-2 pointer-events-none"
      }`}
    >
      <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`w-[2px] bg-current ${on ? "sfx-bar" : ""}`}
            style={{ height: on ? undefined : "3px", animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </span>
      Sound {on ? "on" : "off"}
    </button>
  );
}
