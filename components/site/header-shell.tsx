"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * On the home page the header sits over the hero footage, transparent with
 * white type, and turns into the white bar once the page scrolls. Every
 * other page gets the white bar straight away. Children style themselves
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

  const over = pathname === "/" && top;

  return (
    <header
      data-over={over}
      className="group/h sticky top-0 z-40 border-b border-border bg-white text-ink transition-[background-color,border-color,color] duration-300 data-[over=true]:border-transparent data-[over=true]:bg-transparent data-[over=true]:text-white"
    >
      {children}
    </header>
  );
}
