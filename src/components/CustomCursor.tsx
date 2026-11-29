"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePortfolio } from "./PortfolioContext";

const CELL_SIZE = 96;

export function CustomCursor() {
  const { reducedMotion } = usePortfolio();
  const [dims, setDims] = useState({ cols: 0, rows: 0 });
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastIndexRef = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const updateGrid = () => {
      const cols = Math.ceil(window.innerWidth / CELL_SIZE);
      const rows = Math.ceil(window.innerHeight / CELL_SIZE);
      setDims({ cols, rows });
    };

    updateGrid();
    window.addEventListener("resize", updateGrid);
    return () => window.removeEventListener("resize", updateGrid);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || dims.cols === 0 || dims.rows === 0) return;

    const fadeOutCell = (idx: number | null) => {
      if (idx === null) return;
      const el = cellRefs.current[idx];
      if (!el) return;
      el.style.transition = "opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.opacity = "0";
    };

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-no-custom-cursor="true"], header, nav')) {
        fadeOutCell(lastIndexRef.current);
        lastIndexRef.current = null;
        return;
      }

      const col = Math.floor(e.clientX / CELL_SIZE);
      const row = Math.floor(e.clientY / CELL_SIZE);
      if (col < 0 || col >= dims.cols || row < 0 || row >= dims.rows) return;

      const idx = row * dims.cols + col;
      if (idx === lastIndexRef.current) return;

      // Fade out previous cell
      fadeOutCell(lastIndexRef.current);
      lastIndexRef.current = idx;

      // Snap-light the newly entered square immediately
      const el = cellRefs.current[idx];
      if (el) {
        el.style.transition = "none";
        el.style.opacity = "1";
      }
    };

    const onLeave = () => {
      fadeOutCell(lastIndexRef.current);
      lastIndexRef.current = null;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [dims.cols, dims.rows, reducedMotion]);

  if (reducedMotion || dims.cols === 0 || dims.rows === 0) return null;

  const total = dims.cols * dims.rows;

  return (
    <div
      aria-hidden="true"
      className="hidden md:grid fixed inset-0 z-[45] pointer-events-none mix-blend-difference overflow-hidden"
      style={{
        gridTemplateColumns: `repeat(${dims.cols}, ${CELL_SIZE}px)`,
        gridTemplateRows: `repeat(${dims.rows}, ${CELL_SIZE}px)`,
      }}
    >
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            cellRefs.current[i] = el;
          }}
          className="w-full h-full bg-[#ECECEC] opacity-0"
        />
      ))}
    </div>
  );
}
