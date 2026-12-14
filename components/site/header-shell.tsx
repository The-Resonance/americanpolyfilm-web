"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * On the home page the header sits over the hero footage, transparent with
 * white type, and turns into the white bar once the page scrolls. Every
 * other page gets the white bar straight away. The bottom line is a shadow,
 * not a border, so the bar is exactly as tall as the hero pulls up under it
 * and no strip of page shows above the footage. Children style themselves
 * with group-data-[over=true]/h variants.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [top, setTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setTop(window.scrollY < 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const over = false && pathname === "/" && top; // floating header: never transparent text

  return (
    <header
      data-over={over}
      className="group/h pointer-events-none sticky top-0 z-40 text-ink"
    >
      {children}
    </header>
  );
}
