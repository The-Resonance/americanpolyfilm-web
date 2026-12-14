"use client";

import { useState } from "react";

import { Plus } from "lucide-react";
import { Disclosure } from "@/components/site/disclosure";

export type QA = { q: string; a: React.ReactNode };

/**
 * Questions as accordion rows that open softly. Each row: the number in mono,
 * the question, and a square toggle that fills when open and turns its plus
 * into a cross. All start closed, and opening one closes the others.
 */
export function QuestionList({ items, defaultOpen = null }: { items: QA[]; defaultOpen?: number | null }) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpen);
  return (
    <div className="border-b border-border">
      {items.map((item, i) => (
        <Disclosure
          key={item.q}
          open={openIdx === i}
          onOpenChange={(o) => setOpenIdx(o ? i : null)}
          className="group border-t border-border"
          buttonClassName="grid w-full cursor-pointer grid-cols-[2.25rem_1fr_auto] items-start gap-x-3 py-6 text-left md:grid-cols-[3.5rem_1fr_auto] md:py-7"
          summary={(open) => (
            <>
              <span className="num pt-1.5 font-mono text-[0.75rem] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[clamp(1.125rem,1rem+0.5vw,1.5rem)] leading-[1.3] tracking-[-0.01em] transition-colors duration-200 hover:text-primary">{item.q}</span>
              <span
                aria-hidden
                className={`grid size-9 place-items-center transition-[background-color,color,box-shadow,transform] duration-300 ease-out group-active:scale-90 ${open ? "bg-brand text-white shadow-none" : "text-ink shadow-[inset_0_0_0_1px_var(--border)]"}`}
              >
                <Plus className={`size-4 transition-transform duration-300 ease-out ${open ? "rotate-45" : ""}`} strokeWidth={1.5} />
              </span>
            </>
          )}
        >
          <div className="grid grid-cols-[2.25rem_1fr] gap-x-3 pb-8 md:grid-cols-[3.5rem_1fr]">
            <span />
            <div className="measure pr-12 text-[1.0625rem] leading-[1.65] text-muted-foreground">{item.a}</div>
          </div>
        </Disclosure>
      ))}
    </div>
  );
}
