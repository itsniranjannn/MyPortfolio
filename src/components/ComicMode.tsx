"use client";

import { useEffect, useState } from "react";

/**
 * Easter egg: type "web" anywhere (not in a form field) to flip the whole
 * site into comic-panel mode. Type it again to switch back.
 */
export function ComicMode() {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let buffer = "";
    let hide: ReturnType<typeof setTimeout>;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-3);
      if (buffer === "web") {
        buffer = "";
        const on = document.documentElement.classList.toggle("comic");
        setToast(on ? "COMIC MODE!" : "BACK TO REALITY");
        clearTimeout(hide);
        hide = setTimeout(() => setToast(null), 1400);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(hide);
    };
  }, []);

  if (!toast) return null;
  return (
    <div
      role="status"
      className="comic-toast fixed left-1/2 top-1/2 z-[120] pointer-events-none font-comic text-[clamp(48px,9vw,110px)] text-[#ECECEC]"
    >
      {toast}
    </div>
  );
}
