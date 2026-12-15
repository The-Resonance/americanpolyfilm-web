"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { industryData } from "@/components/blocks/industry-solutions";
import { Reveal } from "@/components/site/reveal";
import { SwipeRow } from "@/components/site/swipe-row";

/**
 * Every industry at once, as a listing grid (Alex's feedback, agreed by John:
 * no tabs to click through). Each card is the industry's photo, its name, its
 * headline and lede, and a link to its page. Three across on desktop, two on
 * tablet; on phones a swipe row with arrows, like the site's other carousels. Cards in a row share one height so their bottom lines
 * align.
 */
export function IndustryGrid() {
  return (
    <SwipeRow
      label="Industries"
      listClassName="-mx-[var(--gutter)] scroll-px-[var(--gutter)] gap-4 px-[var(--gutter)] md:mx-0 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-12 md:overflow-visible md:px-0 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16"
    >
      {industryKeys.map((k, i) => {
        const d = industryData[k];
        return (
          <Reveal as="li" key={k} delay={(i % 3) * 0.05} className="flex w-[84%] shrink-0 snap-start md:w-auto">
            <Link href={pages[k].href} className="group flex w-full flex-col">
              <span className="relative block aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={industryImages[k].src}
                  alt={industryImages[k].alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground">{pages[k].title}</span>
              <span className="display mt-3 block text-pretty text-[1.5rem] leading-[1.15] md:text-[1.625rem]">{d.title}</span>
              <span className="mt-3 block max-w-[46ch] flex-1 text-[0.9375rem] leading-[1.55] text-muted-foreground">{d.lede}</span>
              <span className="mt-6 flex items-center justify-between border-t border-border pt-4 text-[0.9375rem]">
                <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">Learn more</span>
                <span data-keep-icon className="grid size-9 place-items-center border border-border transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </span>
            </Link>
          </Reveal>
        );
      })}
    </SwipeRow>
  );
}
