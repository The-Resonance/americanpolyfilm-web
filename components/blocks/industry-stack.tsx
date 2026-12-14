"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { industryData } from "@/components/blocks/industry-solutions";

/**
 * Industries as stacking cards, after Cofactr's case studies (A1): each
 * industry fills the screen under the header and sticks there while the
 * next one slides up and covers it completely. A plant photo, the name large with its number, the headline,
 * the first uses on ruled rows and one button. Photo on top on phones, photo
 * left on desktop. Pure CSS sticky, so it scrolls natively everywhere.
 */
export function IndustryStack() {
  return (
    <ol className="relative">
      {industryKeys.map((k, i) => {
        const d = industryData[k];
        const Icon = d.icon;
        return (
          <li
            key={k}
            className="sticky top-0"
            style={{ zIndex: i + 1 }}
          >
            <article className="grid h-[100svh] grid-rows-[minmax(0,1fr)_auto] overflow-hidden bg-[#f5f8fa] md:grid-cols-2 md:grid-rows-1">
              <div className="relative min-h-0 overflow-hidden bg-ink">
                <Image src={industryImages[k].src} alt={industryImages[k].alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="photo-grade object-cover" />
                <div aria-hidden className="photo-tint" />
              </div>
              <div className="flex flex-col px-[var(--gutter)] pb-8 pt-6 md:justify-center md:px-12 md:py-12 lg:px-16">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="display text-[clamp(2.5rem,1.6rem+3vw,4rem)] leading-[0.95] tracking-[-0.03em]">{pages[k].title}</h3>
                  <span className="num pt-1 text-[1.5rem] leading-none text-ink/70 md:text-[2rem]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-4 max-w-[30ch] text-pretty text-[1.125rem] leading-[1.3] md:text-[1.375rem]">{d.title}</p>

                <p className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground">Where it goes:</p>
                <ul className="mt-3 grid gap-2">
                  {d.uses.slice(0, 2).map((u, n) => (
                    <li key={u} className="flex items-center gap-3 text-[0.9375rem] leading-[1.35]">
                      <span aria-hidden className={`grid size-10 shrink-0 place-items-center ${n === 0 ? "bg-brand text-white" : "bg-ice text-brand"}`}>
                        <Icon className="size-[1.125rem]" strokeWidth={1.5} />
                      </span>
                      {u}
                    </li>
                  ))}
                </ul>

                <Link
                  href={pages[k].href}
                  className="group mt-7 inline-flex h-12 w-fit items-center gap-6 bg-ice px-5 text-[0.9375rem] text-ink transition-colors hover:bg-brand hover:text-white md:mt-10"
                >
                  Learn more
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
                </Link>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
