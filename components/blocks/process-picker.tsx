"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type ProcessRow = { process: string; grades: { grade: string; note: string | null }[] };

/**
 * The grade by process table, made for phones: pick a process from the chips
 * and its three grades show underneath, so nobody reads a four column table
 * sideways. A null note reads "Ask us". Desktop keeps the full table.
 */
export function ProcessPicker({ rows }: { rows: ProcessRow[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const row = rows[active];
  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Process" className="flex flex-wrap gap-2">
        {rows.map((r, i) => (
          <button
            key={r.process}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`h-10 border px-4 text-[0.875rem] transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.97] ${
              i === active ? "border-ink bg-ink text-white" : "border-border text-ink"
            }`}
          >
            {r.process}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.dl
          key={row.process}
          role="tabpanel"
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 border-t border-ink"
        >
          {row.grades.map((g) => (
            <div key={g.grade} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-4">
              <dt className="text-[0.9375rem]">{g.grade}</dt>
              <dd className={g.note ? "text-[0.9375rem] leading-[1.5] text-muted-foreground" : "font-mono text-[0.8125rem] text-muted-foreground"}>{g.note ?? "Ask us"}</dd>
            </div>
          ))}
        </motion.dl>
      </AnimatePresence>
    </div>
  );
}
