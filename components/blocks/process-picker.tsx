"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type ProcessRow = { process: string; grades: { grade: string; note: string | null }[] };

/**
 * The grade by process table, made for phones. One line of tabs in the site's
 * mono label style that scrolls sideways if it has to, with an ink underline
 * that slides to the chosen process. Under it, the three grades: the grade as
 * a small label, what it does in plain text. A null note reads "Ask us".
 */
export function ProcessPicker({ rows }: { rows: ProcessRow[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const row = rows[active];
  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Process"
        className="-mx-[var(--gutter)] flex gap-6 overflow-x-auto border-b border-border px-[var(--gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {rows.map((r, i) => (
          <button
            key={r.process}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={(e) => {
              setActive(i);
              e.currentTarget.scrollIntoView({ behavior: reduce ? "auto" : "smooth", inline: "center", block: "nearest" });
            }}
            className={`relative shrink-0 whitespace-nowrap pb-3 font-mono text-[0.6875rem] uppercase tracking-[0.06em] transition-colors duration-200 ${
              i === active ? "text-ink" : "text-muted-foreground"
            }`}
          >
            {r.process}
            {i === active ? (
              <motion.span
                layoutId="process-underline"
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
          key={row.process}
          role="tabpanel"
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {row.grades.map((g) => (
            <div key={g.grade} className="border-b border-border py-5">
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted-foreground">{g.grade}</dt>
              <dd className={`mt-2 text-[1.0625rem] leading-[1.45] ${g.note ? "text-ink" : "text-muted-foreground"}`}>{g.note ?? "Ask us"}</dd>
            </div>
          ))}
        </motion.dl>
      </AnimatePresence>
    </div>
  );
}
