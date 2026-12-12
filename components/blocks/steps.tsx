import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

type Step = { title: string; body: React.ReactNode; note?: string };

/** Numbered steps on a single rule. Horizontal on wide screens, stacked on small. */
export function Steps({ steps, className, tone = "paper" }: { steps: Step[]; className?: string; tone?: "paper" | "ink" }) {
  const cols = steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <ol className={cn("grid gap-y-10", cols, className)}>
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.05} className="relative pr-8">
          <div className={cn("flex items-center gap-4 border-t pt-5", tone === "ink" ? "border-ink-line" : "border-foreground")}>
            <span className={cn("num display text-[length:var(--step-3)]", tone === "ink" ? "text-brand" : "text-primary")}>{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="mt-5 text-[length:var(--step-1)] font-semibold leading-snug tracking-[-0.01em]">{s.title}</h3>
          <div className={cn("mt-3 leading-[1.6]", tone === "ink" ? "text-ink-muted" : "text-muted-foreground")}>{s.body}</div>
          {s.note ? <p className={cn("label mt-4", tone === "ink" ? "text-ink-foreground" : "text-foreground")}>{s.note}</p> : null}
        </Reveal>
      ))}
    </ol>
  );
}

/** A vertical timeline, for sequences people read top to bottom. */
export function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative">
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.04} className="grid grid-cols-[3.5rem_1fr] gap-x-6 md:grid-cols-[6rem_1fr_1.2fr] md:gap-x-10">
          <span className="num display relative pt-6 text-[length:var(--step-3)] text-primary">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="border-t border-border pt-7 text-[length:var(--step-1)] font-semibold leading-snug">{s.title}</h3>
          <div className="col-start-2 pb-8 pt-2 leading-[1.6] text-muted-foreground md:col-start-3 md:border-t md:border-border md:pt-7">{s.body}</div>
        </Reveal>
      ))}
    </ol>
  );
}
