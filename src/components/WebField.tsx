"use client";

import { useEffect, useRef } from "react";
import { usePortfolio } from "./PortfolioContext";

/**
 * Interactive web field: faint silk nodes drift across the page and link up
 * when close. Near the cursor they reach out with red threads, and a click
 * fires a small web splat. Fixed, behind content, pointer-events none.
 */
export function WebField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { reducedMotion, isRedBg } = usePortfolio();
  const redRef = useRef(isRedBg);
  redRef.current = isRedBg;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0, H = 0;
    type N = { x: number; y: number; vx: number; vy: number };
    let nodes: N[] = [];
    const mouse = { x: -9999, y: -9999 };
    const splats: { x: number; y: number; t: number; a: number }[] = [];

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (W * H) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    };
    resize();

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const onClick = (e: MouseEvent) => {
      splats.push({ x: e.clientX, y: e.clientY, t: 0, a: Math.random() * Math.PI });
    };

    const LINK = 120, REACH = 190;
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      const ink = redRef.current ? "5,5,5" : "236,236,236";
      const red = redRef.current ? "5,5,5" : "230,36,41";

      for (const n of nodes) {
        // gentle pull toward the cursor, like silk catching a breeze
        const dx = mouse.x - n.x, dy = mouse.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < REACH && d > 1) {
          n.vx += (dx / d) * 0.012;
          n.vy += (dy / d) * 0.012;
        }
        n.vx *= 0.985;
        n.vy *= 0.985;
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
        if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
      }

      ctx.lineWidth = 0.6;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${ink},${(1 - d / LINK) * 0.12})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < REACH) {
          ctx.strokeStyle = `rgba(${red},${(1 - dm / REACH) * 0.55})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          // slight sag so threads look like silk, not lasers
          ctx.quadraticCurveTo((a.x + mouse.x) / 2, (a.y + mouse.y) / 2 + dm * 0.08, a.x, a.y);
          ctx.stroke();
          ctx.lineWidth = 0.6;
        }
        ctx.fillStyle = `rgba(${ink},0.25)`;
        ctx.fillRect(a.x - 0.8, a.y - 0.8, 1.6, 1.6);
      }

      // click splats: spokes + two rings that grow and fade
      for (let i = splats.length - 1; i >= 0; i--) {
        const s = splats[i];
        s.t += 0.03;
        if (s.t >= 1) { splats.splice(i, 1); continue; }
        const r = 18 + s.t * 46;
        ctx.strokeStyle = `rgba(${red},${1 - s.t})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const ang = s.a + (k / 8) * Math.PI * 2;
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + Math.cos(ang) * r, s.y + Math.sin(ang) * r);
        }
        for (const f of [0.45, 0.85]) {
          for (let k = 0; k < 8; k++) {
            const a1 = s.a + (k / 8) * Math.PI * 2, a2 = s.a + ((k + 1) / 8) * Math.PI * 2;
            const am = (a1 + a2) / 2;
            ctx.moveTo(s.x + Math.cos(a1) * r * f, s.y + Math.sin(a1) * r * f);
            ctx.quadraticCurveTo(s.x + Math.cos(am) * r * f * 0.8, s.y + Math.sin(am) * r * f * 0.8,
              s.x + Math.cos(a2) * r * f, s.y + Math.sin(a2) * r * f);
          }
        }
        ctx.stroke();
      }
    };
    frame();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none"
    />
  );
}
