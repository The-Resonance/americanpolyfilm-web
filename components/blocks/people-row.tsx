"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Person = { name: string; role: string };

/**
 * The team as portraits with name and role below. On phones it is a swipe row
 * with a counter, a progress line that fills as you go, and square arrows; the
 * arrows grey out at either end. From tablet up it is a plain four column grid.
 */
export function PeopleRow({ people }: { people: Person[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      const items = [...el.children] as HTMLElement[];
      const left = el.getBoundingClientRect().left;
      let best = 0;
      let dist = Infinity;
      items.forEach((it, i) => {
        const d = Math.abs(it.getBoundingClientRect().left - left - parseFloat(getComputedStyle(el).scrollPaddingLeft || "0"));
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setIndex(max > 0 && el.scrollLeft >= max - 2 ? items.length - 1 : best);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (dir: number) => {
    const el = track.current;
    const next = el?.children[Math.min(Math.max(index + dir, 0), people.length - 1)] as HTMLElement | undefined;
    if (!el || !next) return;
    el.scrollTo({ left: next.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).scrollPaddingLeft || "0"), behavior: "smooth" });
  };

  const btn =
    "grid size-12 place-items-center border border-border text-ink transition-[background-color,color,opacity,transform] duration-200 active:scale-95 disabled:opacity-30 enabled:hover:bg-ink enabled:hover:text-white";

  return (
    <div>
      <ul
        ref={track}
        className="-mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {people.map((p) => (
          <li key={p.name} className="group w-[72%] shrink-0 snap-start sm:w-[44%] md:w-auto">
            <div data-wf-graphic={`Portrait: ${p.name}`} className="relative aspect-[4/5] overflow-hidden bg-muted" />
            <p className="mt-4 text-[1.125rem] leading-snug">{p.name}</p>
            {p.role ? <p className="mt-1 text-[0.9375rem] text-muted-foreground">{p.role}</p> : null}
          </li>
        ))}
      </ul>

      {/* Phone controls: counter, progress line, arrows */}
      <div className="mt-8 flex items-center gap-4 md:hidden">
        <span className="num w-14 shrink-0 font-mono text-[0.75rem] text-muted-foreground">
          {String(index + 1).padStart(2, "0")} / {String(people.length).padStart(2, "0")}
        </span>
        <span aria-hidden className="relative h-px flex-1 bg-border">
          <span className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-150" style={{ width: `${Math.max(progress, 1 / people.length) * 100}%` }} />
        </span>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous person" className={btn} onClick={() => go(-1)} disabled={index === 0}>
            <ArrowLeft className="size-4" strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="Next person" className={btn} onClick={() => go(1)} disabled={index === people.length - 1}>
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
