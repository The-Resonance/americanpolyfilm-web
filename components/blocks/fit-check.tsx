"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * The honest fit check, after Primary Studio's "Primary vs Traditional
 * Agency" block: two columns, each under a full width header bar, the good
 * fit bar filled and the not a fit bar quiet, every line marked with a check
 * or a cross. On phones the two columns become a slider with underline tabs:
 * swipe or tap to move between the lists, one at a time.
 */
export function FitCheck({ good, notFit, footnote }: { good: string[]; notFit: string[]; footnote?: string }) {
  const [tab, setTab] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (i: number) => {
    if (i < 0 || i > 1 || i === tab) return;
    setDir(i > tab ? 1 : -1);
    setTab(i);
  };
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

      {/* Phones: a two part switch, one list at a time. The active side is filled ink so it reads as something you can flip. */}
      <div className="md:hidden">
        <div role="tablist" aria-label="Fit" className="grid grid-cols-2 bg-muted p-1">
          {cols.map((c, i) => (
            <button
              key={c.title}
              type="button"
              role="tab"
              aria-selected={i === tab}
              onClick={() => go(i)}
              className={`relative flex min-h-14 items-center px-3 py-2.5 text-left text-[0.875rem] font-medium min-[400px]:text-[0.9375rem] leading-[1.2] tracking-[-0.005em] transition-colors duration-200 ${i === tab ? "text-white" : "text-ink/60 active:text-ink"}`}
            >
              {i === tab ? (
                <motion.span layoutId="fit-switch" aria-hidden className="absolute inset-0 bg-ink" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }} />
              ) : null}
              <span className="relative flex items-center gap-2">
                <span aria-hidden className={`grid size-5 shrink-0 place-items-center ${i === tab ? "bg-white text-ink" : "border border-ink/30"}`}>
                  {c.yes ? <Check className="size-3" strokeWidth={2} /> : <X className="size-3" strokeWidth={2} />}
                </span>
                <span className="text-balance">{c.title}</span>
              </span>
            </button>
          ))}
        </div>
        {/* A slider: swipe sideways, or tap a tab; the list slides in from the side it came from */}
        <div className="overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.div
              key={tab}
              role="tabpanel"
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: reduce ? 0 : `${d * 100}%`, opacity: reduce ? 1 : 0.4 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: reduce ? 0 : `${d * -100}%`, opacity: reduce ? 1 : 0.4 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50 || info.velocity.x < -400) go(tab + 1);
                else if (info.offset.x > 50 || info.velocity.x > 400) go(tab - 1);
              }}
              className="touch-pan-y"
            >
              {list(cols[tab].items, cols[tab].yes)}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {footnote ? <p className="mt-10 text-muted-foreground">{footnote}</p> : null}
    </div>
  );
}
