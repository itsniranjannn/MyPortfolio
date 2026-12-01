"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";

export interface SectionIndicator {
  number: string;
  label: string;
}

interface PortfolioContextValue {
  activeSection: SectionIndicator;
  setActiveSection: (section: SectionIndicator) => void;
  bgColor: string;
  setBgColor: (color: string) => void;
  isRedBg: boolean;
  loaderDone: boolean;
  setLoaderDone: (done: boolean) => void;
  isTransitioning: boolean;
  navigateWithCurtain: (href: string) => void;
  reducedMotion: boolean;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<SectionIndicator>({
    number: "01",
    label: "Origin",
  });
  const [bgColor, setBgColor] = useState<string>("#050505");
  const [loaderDone, setLoaderDone] = useState<boolean>(false);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const checkInitial = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setLoaderDone(true);
        return;
      }
      try {
        const navEntry = performance.getEntriesByType("navigation")[0] as
          | PerformanceNavigationTiming
          | undefined;
        const isReload = navEntry?.type === "reload";
        const isHardRefresh = isReload && navEntry.transferSize > 0;

        if (!isHardRefresh && sessionStorage.getItem("nk_loader_seen") === "1") {
          setLoaderDone(true);
        } else {
          sessionStorage.setItem("nk_loader_seen", "1");
        }
      } catch {}
    };
    checkInitial();
    mq.addEventListener("change", checkInitial);
    return () => mq.removeEventListener("change", checkInitial);
  }, []);

  // Initialize Lenis smooth scroll when reduced motion is off
  useEffect(() => {
    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, pathname]);

  // Sync body background and text color
  const isRedBg = bgColor.toUpperCase() === "#E62429";

  useEffect(() => {
    document.body.style.backgroundColor = bgColor;
    document.body.style.color = isRedBg ? "#050505" : "#ECECEC";
  }, [bgColor, isRedBg]);

  const navigateWithCurtain = useCallback(
    (href: string) => {
      // Handle hash links on the home page directly
      if (href.startsWith("/#") && pathname === "/") {
        const id = href.slice(2);
        const el = document.getElementById(id);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el);
          } else {
            el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
          }
          return;
        }
      }

      if (href === pathname) {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }

      if (reducedMotion) {
        router.push(href);
        return;
      }

      setIsTransitioning(true);
      setTimeout(() => {
        router.push(href);
        window.scrollTo(0, 0);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 320);
      }, 380);
    },
    [pathname, reducedMotion, router]
  );

  return (
    <PortfolioContext.Provider
      value={{
        activeSection,
        setActiveSection,
        bgColor,
        setBgColor,
        isRedBg,
        loaderDone,
        setLoaderDone,
        isTransitioning,
        navigateWithCurtain,
        reducedMotion,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}
