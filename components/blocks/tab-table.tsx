"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type TabRow = { tab: string; items: { k: string; v: string | null }[] };

/**
 * A table made for phones: one line of tabs in the site's mono label style
 * that scrolls sideways if it has to, with an ink underline that slides to the
 * chosen tab. Under it, that tab's rows: a small label, then plain text. A null
 * value reads "Ask us". Used wherever a wide table would be read sideways.
 */
export function TabTable({ rows, label, defaultIndex = 0, className = "mt-10" }: { rows: TabRow[]; label: string; defaultIndex?: number; className?: string }) {
  const [active, setActive] = useState(defaultIndex);
  const reduce = useReducedMotion();
  const row = rows[active];
  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="-mx-[var(--gutter)] flex gap-6 overflow-x-auto border-b border-border px-[var(--gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {rows.map((r, i) => (
          <button
            key={r.tab}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={(e) => {
              setActive(i);
              e.currentTarget.scrollIntoView({ behavior: reduce ? "auto" : "smooth", inline: "center", block: "nearest" });
            }}
            className={`relative shrink-0 whitespace-nowrap pb-3 font-mono text-[0.6875rem] uppercase tracking-[0.06em] transition-colors duration-200 ${
              i === active ? "text-ink" : "text-muted-foreground hover:text-ink"
            }`}
          >
            {r.tab}
            {i === active ? (
              <motion.span
                layoutId={`${label}-underline`}
                aria-hidden
                className="absolute inset-x-0 -bottom-px h-[2px] bg-ink"
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }}
              />
            ) : null}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.dl
          key={row.tab}
          role="tabpanel"
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {row.items.map((g) => (
            <div key={g.k} className="border-b border-border py-5">
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted-foreground">{g.k}</dt>
              <dd className={`mt-2 text-[1.0625rem] leading-[1.45] ${g.v ? "text-ink" : "text-muted-foreground"}`}>{g.v ?? "Ask us"}</dd>
            </div>
          ))}
        </motion.dl>
      </AnimatePresence>
    </div>
  );
}
