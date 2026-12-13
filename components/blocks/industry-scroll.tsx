"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { TextLink } from "@/components/site/action-link";
import { industryData, type Key } from "@/components/blocks/industry-solutions";
import { MobilePicker } from "@/components/blocks/industry-mobile";

/**
 * The industries as a pinned scroll: the plant photo stays fixed while the six
 * industries scroll past, and it swaps to whichever one is in the middle of the
 * screen. Phones pin the photo under the header; desktop pins it in the left
 * half. A thin blue bar under the photo shows how far through the six you are.
 */
export function IndustryScroll() {
  const [active, setActive] = useState<Key>(industryKeys[0]);
  const items = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.key as Key);
        }
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const n = industryKeys.indexOf(active);

  return (
    <>
    <MobilePicker />
    <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8">
      <div className="sticky top-28 col-span-6 h-[calc(100svh-9rem)] self-start">
        <div className="relative h-full overflow-hidden bg-ink">
          {industryKeys.map((k) => (
            <Image
              key={k}
              src={industryImages[k].src}
              alt={k === active ? industryImages[k].alt : ""}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`photo-grade object-cover transition-opacity duration-500 ${k === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <div aria-hidden className="photo-tint" />
        </div>
        <div aria-hidden className="h-[3px] bg-ice">
          <div className="h-full bg-brand transition-[width] duration-500" style={{ width: `${((n + 1) / industryKeys.length) * 100}%` }} />
        </div>
      </div>

      <ol className="col-span-5 col-start-8 border-t border-ink">
        {industryKeys.map((k, i) => {
          const d = industryData[k];
          const on = k === active;
          return (
            <li
              key={k}
              ref={(el) => {
                items.current[i] = el;
              }}
              data-key={k}
              className={`flex min-h-[calc(100svh-9rem)] flex-col border-b border-border pb-16 pt-6 transition-opacity duration-300 last:min-h-0 last:border-b-0 ${on ? "opacity-100" : "opacity-35"}`}
            >
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-brand">
                <span className="num">
                  {String(i + 1).padStart(2, "0")} / {String(industryKeys.length).padStart(2, "0")}
                </span>
                &nbsp;&nbsp;{pages[k].title}
              </p>
              <h3 className="display mt-4 text-pretty text-[1.625rem] leading-[1.1] md:text-[2rem] lg:text-[clamp(2rem,1.5rem+1vw,2.5rem)]">{d.title}</h3>
              <p className="mt-4 max-w-[44ch] text-[0.9375rem] leading-[1.55] text-muted-foreground">{d.lede}</p>
              <ul className="mt-6">
                {d.uses.slice(0, 3).map((u) => (
                  <li key={u} className="flex gap-3 border-t border-border py-3 text-[0.9375rem] leading-[1.45]">
                    <span aria-hidden className="mt-[0.45em] size-1.5 shrink-0 bg-brand" />
                    {u}
                  </li>
                ))}
              </ul>
              <TextLink href={pages[k].href} className="mt-6 self-start">
                Learn more
              </TextLink>
            </li>
          );
        })}
      </ol>
    </div>
    </>
  );
}
