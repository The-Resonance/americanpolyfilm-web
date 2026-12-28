"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { TextLink } from "@/components/site/action-link";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { industryData } from "@/components/blocks/industry-solutions";
import { cn } from "@/lib/utils";

/**
 * Home industries after Retool's "Empowering business growth across multiple
 * industries" (A1), picked by Israel on Dec 28: one photo on the left that
 * follows the open industry, and the six industries on the right as rows that
 * open one at a time with their line, first uses and a link. Much shorter
 * than the stacked cards, and on phones it reads as a plain list that opens,
 * with the photo inside the open row.
 */
export function IndustryAccordion() {
  const [open, setOpen] = useState<(typeof industryKeys)[number]>("medical");

  return (
    <div className="grid border border-border md:grid-cols-2">
      <div className="relative hidden min-h-[34rem] overflow-hidden bg-ink md:block">
        {industryKeys.map((k) => (
          <Image
            key={k}
            src={industryImages[k].src}
            alt={industryImages[k].alt}
            fill
            sizes="50vw"
            className={cn("photo-grade object-cover transition-opacity duration-500", open === k ? "opacity-100" : "opacity-0")}
          />
        ))}
        <div aria-hidden className="photo-tint" />
      </div>

      <ul className="md:border-l md:border-border">
        {industryKeys.map((k, i) => {
          const d = industryData[k];
          const isOpen = open === k;
          const id = `industry-${k}`;
          return (
            <li key={k} className={cn("border-border", i > 0 && "border-t")}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(k)}
                  className={cn(
                    "flex w-full items-center gap-4 px-5 py-5 text-left transition-colors duration-300 md:px-8",
                    isOpen ? "bg-card" : "hover:bg-card/60",
                  )}
                >
                  <span className="num w-7 shrink-0 text-[0.8125rem] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-[1.125rem] leading-tight md:text-[1.25rem]">{pages[k].title}</span>
                  {isOpen ? (
                    <Minus aria-hidden className="size-4 shrink-0" strokeWidth={1.5} />
                  ) : (
                    <Plus aria-hidden className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
                  )}
                </button>
              </h3>
              {/* Opens and closes smoothly (Israel, Dec 28): the row's height eases between 0fr and 1fr. */}
              <div
                id={id}
                inert={!isOpen}
                className={cn(
                  "grid bg-card transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="min-h-0 overflow-hidden">
                <div className="px-5 pb-7 md:px-8 md:pl-[4.75rem]">
                <div className="relative mb-5 aspect-[4/3] overflow-hidden bg-ink md:hidden">
                  <Image src={industryImages[k].src} alt={industryImages[k].alt} fill sizes="100vw" className="photo-grade object-cover" />
                  <div aria-hidden className="photo-tint" />
                </div>
                <p className="max-w-[44ch] text-[1rem] leading-[1.55] text-muted-foreground">{d.lede}</p>
                <ul className="mt-4 grid gap-1.5">
                  {d.uses.slice(0, 3).map((u) => (
                    <li key={u} className="flex gap-3 text-[0.9375rem] leading-[1.4]">
                      <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 bg-foreground" />
                      {u}
                    </li>
                  ))}
                </ul>
                <TextLink href={pages[k].href} className="mt-5 inline-flex">
                  Learn more
                </TextLink>
                </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
