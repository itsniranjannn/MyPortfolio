"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LOADER_GREETINGS } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function LoaderCurtain() {
  const { loaderDone, setLoaderDone, isTransitioning, reducedMotion } =
    usePortfolio();
  const [index, setIndex] = useState(0);
  const [slidingOut, setSlidingOut] = useState(false);

  useEffect(() => {
    if (reducedMotion || loaderDone) return;

    const stepMs = 280;
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev >= LOADER_GREETINGS.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setSlidingOut(true);
            setTimeout(() => {
              setLoaderDone(true);
            }, 650);
          }, 220);
          return prev;
        }
        return prev + 1;
      });
    }, stepMs);

    return () => clearInterval(interval);
  }, [loaderDone, reducedMotion, setLoaderDone]);

  return (
    <>
      {/* Initial 2-second multilingual loader */}
      <AnimatePresence>
        {!loaderDone && !reducedMotion && (
          <motion.div
            key="initial-loader"
            initial={{ y: "0%" }}
            animate={{ y: slidingOut ? "-100%" : "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505] select-none"
            aria-label="Loading portfolio"
          >
            <div className="flex items-center gap-4 px-6">
              <span
                className="inline-block h-3.5 w-3.5 rounded-full bg-[#E62429] shrink-0"
                aria-hidden="true"
              />
              <span className="font-comic text-5xl sm:text-7xl md:text-8xl text-[#ECECEC] tracking-wide">
                {LOADER_GREETINGS[index]?.text}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page-to-page curtain transition */}
      <AnimatePresence>
        {isTransitioning && !reducedMotion && (
          <motion.div
            key="page-curtain"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[95] bg-[#050505] pointer-events-none"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
