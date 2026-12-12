import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

type Spec = { label: string; value: string; unit: string; note: string };

/** The numbers a buyer checks first, set like a readout. */
export function SpecStrip({ specs, tone = "ink" }: { specs: Spec[]; tone?: "ink" | "paper" }) {
  return (
    <dl className={cn("grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5", tone === "ink" ? "divide-ink-line" : "")}>
      {specs.map((s, i) => (
        <Reveal
          key={s.label}
          delay={i * 0.04}
          className={cn(
            "flex flex-col gap-3 border-t py-7 pr-6",
            tone === "ink" ? "border-ink-line" : "border-border",
            i > 0 && "xl:border-l xl:pl-6",
            tone === "ink" ? "xl:border-l-ink-line" : "xl:border-l-border",
          )}
        >
          <dt className={cn("label", tone === "ink" ? "text-ink-muted" : "text-muted-foreground")}>{s.label}</dt>
          <dd className="flex flex-col gap-2">
            <span className="num display text-[length:var(--step-3)] xl:whitespace-nowrap">{s.value}</span>
            <span className={cn("font-mono text-[0.9375rem]", tone === "ink" ? "text-primary" : "text-primary")}>{s.unit}</span>
            <span className={cn("text-[0.9375rem] leading-snug", tone === "ink" ? "text-ink-muted" : "text-muted-foreground")}>{s.note}</span>
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}
