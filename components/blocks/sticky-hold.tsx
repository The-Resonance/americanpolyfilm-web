"use client";

import { useEffect, useRef } from "react";

/*
 * Holds a section in place while the next one slides up over it (the "fixed"
 * hero). It sticks under the header when it fits on screen; when it is taller
 * than the screen (phones) it first scrolls until its bottom shows, then holds,
 * so nothing in it is ever hidden before the next section covers it.
 */
export function StickyHold({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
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
    <div ref={ref} className={`sticky ${className ?? ""}`} style={{ top: 0 }}>
      {children}
    </div>
  );
}
