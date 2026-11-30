"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePortfolio } from "./PortfolioContext";
import { WebLoader } from "./WebLoader";

export function LoaderCurtain() {
  const { loaderDone, setLoaderDone, isTransitioning, reducedMotion } =
    usePortfolio();
  const [slidingOut, setSlidingOut] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Web loader finished (or skipped): lift the curtain, then reveal the page
  const handleDone = useCallback(() => {
    setSlidingOut(true);
    timer.current = setTimeout(() => setLoaderDone(true), 650);
  }, [setLoaderDone]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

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
            <WebLoader onDone={handleDone} />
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
