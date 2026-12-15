"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A row you swipe on phones, with two square arrows under it on the left that
 * grey out at either end. From tablet up the list takes the layout its
 * listClassName gives it (usually a grid) and the arrows are gone.
 *
 * The row only ever moves sideways: overflow-y is hidden so a diagonal drag
 * (or cards still fading in) can't scroll it up and leave it out of place.
 */
export function SwipeRow({
  children,
  label,
  listClassName,
  controlsClassName,
}: {
  children: React.ReactNode;
  label: string;
  listClassName?: string;
  controlsClassName?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setAtStart(el.scrollLeft <= 2);
      setAtEnd(max <= 2 || el.scrollLeft >= max - 2);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft || "0") || 0;
    const items = [...el.children] as HTMLElement[];
    const now = el.scrollLeft;
    const lefts = items.map((it) => it.offsetLeft - el.offsetLeft - pad);
    const target = dir > 0 ? lefts.find((l) => l > now + 4) : [...lefts].reverse().find((l) => l < now - 4);
    el.scrollTo({ left: target ?? (dir > 0 ? el.scrollWidth : 0), behavior: "smooth" });
  };

  const btn =
    "grid size-12 place-items-center border border-border bg-background text-ink transition-[background-color,color,opacity,transform] duration-200 active:scale-95 disabled:opacity-30 enabled:hover:bg-ink enabled:hover:text-white";

  return (
    <div>
      <ul ref={track} aria-label={label} className={cn("flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", listClassName)}>
        {children}
      </ul>
      <div className={cn("mt-6 flex gap-2 md:hidden", controlsClassName)}>
        <button type="button" aria-label="Previous" className={btn} onClick={() => go(-1)} disabled={atStart}>
          <ArrowLeft className="size-4" strokeWidth={1.5} />
        </button>
        <button type="button" aria-label="Next" className={btn} onClick={() => go(1)} disabled={atEnd}>
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
