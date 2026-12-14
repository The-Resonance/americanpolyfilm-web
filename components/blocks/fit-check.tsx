import { Check, X } from "lucide-react";
import { Reveal } from "@/components/site/reveal";

/**
 * The honest fit check, ruled like a spec sheet on white: two columns under one
 * ink line, each answer on its own hairline row. A good fit is marked with a
 * blue square, not your supplier with an outlined one. No boxes, no navy card.
 */
export function FitCheck({ good, notFit, footnote }: { good: string[]; notFit: string[]; footnote?: string }) {
  const col = (title: string, items: string[], yes: boolean, delay = 0) => (
    <Reveal delay={delay} className="border-t border-ink">
      <p className={`py-5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] ${yes ? "text-brand" : "text-muted-foreground"}`}>{title}</p>
      <ul>
        {items.map((g) => (
          <li key={g} className="flex items-start gap-4 border-t border-border py-5 text-[1.0625rem] leading-[1.45]">
            <span aria-hidden className={`grid size-6 shrink-0 place-items-center ${yes ? "bg-brand text-white" : "text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]"}`}>
              {yes ? <Check className="size-3.5" strokeWidth={2.5} /> : <X className="size-3.5" strokeWidth={2} />}
            </span>
            <span className={yes ? "text-ink" : "text-muted-foreground"}>{g}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
  return (
    <div>
      <div className="grid gap-12 md:grid-cols-2 md:gap-8">
        {col("We're a good fit if", good, true)}
        {col("We're not your supplier if", notFit, false, 0.06)}
      </div>
      {footnote ? <p className="mt-10 text-muted-foreground">{footnote}</p> : null}
    </div>
  );
}
