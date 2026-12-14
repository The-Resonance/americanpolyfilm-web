"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { industryData } from "@/components/blocks/industry-solutions";

/**
 * Industries as stacking cards, after Cofactr's case studies (A1): each
 * industry is a card that sticks under the header while the next one slides
 * up over it. A plant photo, the name large with its number, the headline,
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
            className="sticky top-[76px] pb-4 md:top-[88px] md:pb-6"
            style={{ zIndex: i + 1 }}
          >
            <article className="grid overflow-hidden border border-border bg-[#f5f8fa] shadow-[0_-12px_30px_-18px_rgba(2,14,29,0.35)] md:h-[min(78svh,40rem)] md:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden bg-ink md:aspect-auto md:h-full">
                <Image src={industryImages[k].src} alt={industryImages[k].alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="photo-grade object-cover" />
                <div aria-hidden className="photo-tint" />
              </div>
              <div className="flex flex-col p-6 md:p-10">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="display text-[clamp(2.5rem,1.6rem+3vw,4rem)] leading-[0.95] tracking-[-0.03em]">{pages[k].title}</h3>
                  <span className="num pt-1 text-[1.5rem] leading-none text-ink/70 md:text-[2rem]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-4 max-w-[30ch] text-pretty text-[1.125rem] leading-[1.3] md:text-[1.375rem]">{d.title}</p>

                <p className="mt-7 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground">Where it goes:</p>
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
                  className="group mt-8 inline-flex h-12 w-fit items-center gap-6 bg-ice px-5 text-[0.9375rem] text-ink transition-colors hover:bg-brand hover:text-white md:mt-auto"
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
