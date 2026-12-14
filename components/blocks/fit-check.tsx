"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * The honest fit check, after Primary Studio's "Primary vs Traditional
 * Agency" block: two columns, each under a full width header bar, the good
 * fit bar filled and the not a fit bar quiet, every line marked with a check
 * or a cross. On phones the two columns become underline tabs, so the reader
 * sees one list at a time instead of seven rows in a stack.
 */
export function FitCheck({ good, notFit, footnote }: { good: string[]; notFit: string[]; footnote?: string }) {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const cols = [
    { title: "We're a good fit if", items: good, yes: true },
    { title: "We're not your supplier if", items: notFit, yes: false },
  ];

  const list = (items: string[], yes: boolean) => (
    <ul>
      {items.map((g) => (
        <li key={g} className="flex items-start gap-4 border-b border-border py-5 text-[1.0625rem] leading-[1.45]">
          <span data-keep-icon aria-hidden className={`mt-0.5 grid size-6 shrink-0 place-items-center ${yes ? "bg-ink text-white" : "text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]"}`}>
            {yes ? <Check className="size-3.5" strokeWidth={2.5} /> : <X className="size-3.5" strokeWidth={2} />}
          </span>
          <span className={yes ? "text-ink" : "text-muted-foreground"}>{g}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      {/* Desktop and tablet: side by side under header bars */}
      <div className="hidden gap-8 md:grid md:grid-cols-2">
        {cols.map((c) => (
          <div key={c.title}>
            <p className={`flex h-11 items-center px-4 font-mono text-[0.6875rem] uppercase tracking-[0.06em] ${c.yes ? "bg-ink text-white" : "bg-muted text-muted-foreground"}`}>{c.title}</p>
            {list(c.items, c.yes)}
          </div>
        ))}
      </div>

      {/* Phones: underline tabs, one list at a time */}
      <div className="md:hidden">
        <div role="tablist" aria-label="Fit" className="-mx-[var(--gutter)] flex gap-5 overflow-x-auto border-b border-border px-[var(--gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {cols.map((c, i) => (
            <button
              key={c.title}
              type="button"
              role="tab"
              aria-selected={i === tab}
              onClick={() => setTab(i)}
              className={`relative shrink-0 whitespace-nowrap pb-3 font-mono text-[0.6875rem] uppercase tracking-[0.04em] transition-colors duration-200 ${i === tab ? "text-ink" : "text-muted-foreground"}`}
            >
              {c.title}
              {i === tab ? (
                <motion.span layoutId="fit-underline" aria-hidden className="absolute inset-x-0 -bottom-px h-[2px] bg-ink" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }} />
              ) : null}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {list(cols[tab].items, cols[tab].yes)}
          </motion.div>
        </AnimatePresence>
      </div>

      {footnote ? <p className="mt-10 text-muted-foreground">{footnote}</p> : null}
    </div>
  );
}
