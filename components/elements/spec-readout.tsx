import { Droplet, FlaskConical, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export type ReadoutItem = { label: string; value: string; note?: string };

/**
 * The spec block from the Figma brand boards: IBM Plex Mono, uppercase labels,
 * values set large, columns split by a short white rule. Every number here is
 * one APi already publishes.
 */
export function SpecReadout({ items, className, tone = "ink" }: { items: ReadoutItem[]; className?: string; tone?: "ink" | "paper" }) {
  const ink = tone === "ink";
  return (
    <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-8 font-mono sm:grid-cols-3 lg:flex lg:flex-nowrap lg:gap-0", className)}>
      {items.map((it) => (
        <div key={it.label} className={cn("lg:border-l-[3px] lg:px-7 lg:first:border-l-0 lg:first:pl-0", ink ? "lg:border-ink-foreground" : "lg:border-ink")}>
          <dt className={cn("text-[0.6875rem] uppercase tracking-[0.04em]", ink ? "text-ink-muted" : "text-muted-foreground")}>{it.label}</dt>
          <dd className="num mt-1.5 whitespace-nowrap text-[clamp(1.0625rem,0.9rem+0.55vw,1.4rem)] uppercase leading-tight">{it.value}</dd>
          {it.note ? <dd className={cn("mt-1 text-[0.75rem] tracking-[0.01em]", ink ? "text-ink-muted" : "text-muted-foreground")}>{it.note}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

const marks = [
  { icon: Sun, label: "UV", grade: "Aliphatic" },
  { icon: Droplet, label: "H₂O", grade: "Polyether" },
  { icon: FlaskConical, label: "Chem.", grade: "Polyester" },
] as const;

/** The resistance symbols from the Figma spec block, one per TPU grade. */
export function ResistanceMarks({ className, withGrade }: { className?: string; withGrade?: boolean }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[0.6875rem] uppercase tracking-[0.04em]", className)}>
      {marks.map((m) => (
        <li key={m.label} className="flex items-center gap-2">
          <m.icon aria-hidden className="size-4" strokeWidth={1.25} />
          <span>{m.label}</span>
          {withGrade ? <span className="opacity-60">{m.grade}</span> : null}
        </li>
      ))}
    </ul>
  );
}
