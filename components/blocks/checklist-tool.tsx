"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type ChecklistItem = { k: string; body: string; tip?: string };

/**
 * The twelve lines of a TPU film spec. Mark each one known or not yet, so nobody
 * mistakes a guess for a requirement. State lives on the page only.
 */
export function ChecklistTool({ items }: { items: ChecklistItem[] }) {
  const [known, setKnown] = useState<Record<string, boolean>>({});
  const count = Object.values(known).filter(Boolean).length;
  const pct = Math.round((count / items.length) * 100);

  return (
    <div>
      <div className="sticky top-16 z-10 md:top-[108px] -mx-5 border-b border-border bg-background/95 px-5 py-4 backdrop-blur md:mx-0 md:px-0">
        <div className="flex items-center justify-between gap-6">
          <p className="text-[0.875rem]">
            <span className="num">{count}</span> of {items.length} known
            <span className="text-muted-foreground">. Blanks are fine on a first request.</span>
          </p>
          <button type="button" onClick={() => window.print()} className="text-[0.875rem] font-medium text-primary underline-offset-4 hover:underline">
            Print the checklist
          </button>
        </div>
        <div className="mt-3 h-1 bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Checklist progress">
          <div className="h-full origin-left bg-brand transition-transform duration-300 ease-out" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
      </div>
      <ol className="mt-2">
        {items.map((it, i) => {
          const on = !!known[it.k];
          return (
            <li key={it.k} className="grid gap-4 border-b border-border py-8 md:grid-cols-[4rem_1fr_auto] md:gap-8">
              <span className="num font-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[length:var(--fs-h3)] tracking-[-0.01em]">{it.k}</h3>
                <p className="measure mt-3 leading-[1.65] text-muted-foreground">{it.body}</p>
                {it.tip ? <p className="measure mt-3 text-[0.9375rem] italic leading-[1.6]">{it.tip}</p> : null}
              </div>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setKnown((s) => ({ ...s, [it.k]: !s[it.k] }))}
                className={cn(
                  "inline-flex h-11 items-center gap-2 self-start border px-4 text-[0.875rem] font-medium transition-colors duration-150",
                  on ? "border-ink bg-ink text-ink-foreground" : "border-input bg-background hover:border-foreground/50",
                )}
              >
                <Check aria-hidden className={cn("size-4 transition-opacity", on ? "opacity-100" : "opacity-30")} strokeWidth={2} />
                {on ? "Known" : "Not yet"}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
