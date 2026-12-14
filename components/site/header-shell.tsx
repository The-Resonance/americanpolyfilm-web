"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Tone = "dark" | "light";

/** Relative luminance of an rgb() or rgba() color, or null when it is mostly transparent. */
function luminance(color: string): number | null {
  const m = color.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
  if (a < 0.5) return null;
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/**
 * The header floats over the page with no bar of its own, so the logo reads
 * whatever sits behind it. On every scroll it looks at the page under the
 * logo: over a dark surface the logo turns white, over a light one it stays
 * ink. Children style themselves with group-data-[logo=light]/h variants.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const [tone, setTone] = useState<Tone>("dark");

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const header = ref.current;
      const logo = header?.querySelector<HTMLElement>("a[href='/']");
      if (!header || !logo) return;
      const r = logo.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      let next: Tone = "dark";
      for (const el of document.elementsFromPoint(x, y)) {
        if (header.contains(el)) continue;
        const html = el as HTMLElement;
        // A wireframe placeholder is a light gray box, whatever it holds.
        if (html.dataset?.wf !== undefined || html.dataset?.wfGraphic !== undefined) break;
        // Live footage or a photo with no gray box over it reads as dark.
        if ((el.tagName === "VIDEO" || el.tagName === "IMG") && getComputedStyle(el).opacity !== "0") {
          next = "light";
          break;
        }
        const l = luminance(getComputedStyle(el).backgroundColor);
        if (l === null) continue;
        next = l < 0.3 ? "light" : "dark";
        break;
      }
      setTone(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    // Placeholders are marked after the first paint, so read again shortly after.
    const late = window.setTimeout(read, 600);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.clearTimeout(late);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <header ref={ref} data-logo={tone} className="group/h pointer-events-none sticky top-0 z-40 text-ink">
      {children}
    </header>
  );
}
