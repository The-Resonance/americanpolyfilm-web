"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { TextLink } from "@/components/site/action-link";
import { industryData, type Key } from "@/components/blocks/industry-solutions";

/**
 * Industries, on every screen: a sliding row of icon chips on top, a square plant
 * photo, then the chosen industry (beside the photo on desktop). Tap a chip, or swipe
 * the photo left and right to move through the six.
 */
export function MobilePicker() {
  const [active, setActive] = useState<Key>(industryKeys[0]);
  const rail = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const i = industryKeys.indexOf(active);
  const d = industryData[active];

  useEffect(() => {
    const chip = rail.current?.querySelector<HTMLElement>(`[data-key="${active}"]`);
    const r = rail.current;
    if (chip && r) r.scrollTo({ left: chip.offsetLeft - r.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const go = (step: number) => setActive(industryKeys[(i + step + industryKeys.length) % industryKeys.length]);

  return (
    <div>
      <div
        ref={rail}
        role="tablist"
        aria-label="Industries"
        className="-mx-[var(--gutter)] flex snap-x gap-2 overflow-x-auto px-[var(--gutter)] pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {industryKeys.map((k) => {
          const Icon = industryData[k].icon;
          const on = k === active;
          return (
            <button
              key={k}
              data-key={k}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="industry-mobile-panel"
              onClick={() => setActive(k)}
              className={`flex h-12 shrink-0 snap-start items-center gap-2.5 px-4 font-mono lg:h-14 lg:justify-center lg:px-3 lg:text-center text-[0.6875rem] uppercase tracking-[0.06em] transition-colors ${on ? "bg-brand text-white" : "text-ink/60 shadow-[inset_0_0_0_1px_var(--border)]"}`}
            >
              <Icon aria-hidden className="size-[1.125rem]" strokeWidth={1.25} />
              {pages[k].title}
            </button>
          );
        })}
      </div>

      <div id="industry-mobile-panel" role="tabpanel" className="mt-5 lg:mt-8 lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
        <div
          className="relative aspect-square overflow-hidden bg-ink lg:aspect-[5/4]"
          onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (startX.current === null) return;
            const dx = e.changedTouches[0].clientX - startX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            startX.current = null;
          }}
        >
          {industryKeys.map((k) => (
            <Image
              key={k}
              src={industryImages[k].src}
              alt={k === active ? industryImages[k].alt : ""}
              fill
              sizes="100vw"
              className={`photo-grade object-cover transition-opacity duration-500 ${k === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <div aria-hidden className="photo-tint" />
        </div>
        <div aria-hidden className="h-[3px] bg-ice">
          <div className="h-full bg-brand transition-[width] duration-500" style={{ width: `${((i + 1) / industryKeys.length) * 100}%` }} />
        </div>
        </div>
        <div className="lg:col-span-6 lg:flex lg:flex-col lg:border-t lg:border-ink lg:pt-6">

        <p className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-brand lg:mt-0">
          <span className="num">
            {String(i + 1).padStart(2, "0")} / {String(industryKeys.length).padStart(2, "0")}
          </span>
          <span className="hidden lg:inline">&nbsp;&nbsp;{pages[active].title}</span>
        </p>
        <h3 className="display mt-3 text-pretty text-[1.625rem] leading-[1.1] md:text-[2rem] lg:mt-4 lg:text-[clamp(2rem,1.4rem+1vw,2.5rem)]">{d.title}</h3>
        <p className="mt-4 max-w-[44ch] text-[0.9375rem] leading-[1.55] text-muted-foreground">{d.lede}</p>
        <ul className="mt-6">
          {d.uses.map((u, n) => (
            <li key={u} className={`flex gap-3 border-t border-border py-3 text-[0.9375rem] leading-[1.45] ${n > 2 ? "hidden lg:flex" : ""}`}>
              <span aria-hidden className="mt-[0.45em] size-1.5 shrink-0 bg-brand" />
              {u}
            </li>
          ))}
        </ul>
        <TextLink href={pages[active].href} className="mt-6 lg:mt-auto lg:self-start lg:pt-8">
          Learn more
        </TextLink>
        </div>
      </div>
    </div>
  );
}
