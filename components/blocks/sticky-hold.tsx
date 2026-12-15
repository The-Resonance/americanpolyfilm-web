"use client";

import { useEffect, useRef } from "react";

/*
 * Holds a section in place while the next one slides up over it (the "fixed"
 * hero), on desktop only. It sticks under the header when it fits on screen;
 * when it is taller it first scrolls until its bottom shows, then holds. On
 * phones it scrolls like any section, so the page never jumps.
 */
export function StickyHold({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const desk = window.matchMedia("(min-width: 1024px)");
    const fit = () => {
      // Phones scroll normally: Safari's toolbars change the screen height mid scroll,
      // which would move a held section, so the hold only runs on desktop.
      if (!desk.matches) {
        el.style.top = "";
        el.style.removeProperty("--hold-h");
        return;
      }
      const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      // The space under everything above it on first load (review bar and header),
      // so the section inside fills the first screen exactly.
      const above = Math.max(header, el.parentElement ? el.parentElement.getBoundingClientRect().top + window.scrollY : header);
      el.style.setProperty("--hold-h", `${Math.round(window.innerHeight - above)}px`);
      const top = Math.min(header, window.innerHeight - el.offsetHeight);
      el.style.top = `${Math.round(top)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);
  return (
    <div ref={ref} className={`lg:sticky ${className ?? ""}`}>
      {children}
    </div>
  );
}
