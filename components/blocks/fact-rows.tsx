import { cn } from "@/lib/utils";

type Row = { term: React.ReactNode; detail: React.ReactNode };

/** Spec sheet rows: term on the left, answer on the right, hairline between. */
export function FactRows({ rows, className, tone = "paper" }: { rows: Row[]; className?: string; tone?: "paper" | "ink" }) {
  return (
    <dl className={cn("border-b", tone === "ink" ? "border-ink-line" : "border-border", className)}>
      {rows.map((r, i) => (
        <div
          key={i}
          className={cn("grid gap-2 border-t py-6 md:grid-cols-12 md:gap-8", tone === "ink" ? "border-ink-line" : "border-border")}
        >
          <dt className="font-semibold md:col-span-4">{r.term}</dt>
          <dd className={cn("leading-[1.6] md:col-span-8", tone === "ink" ? "text-ink-muted" : "text-muted-foreground")}>{r.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
