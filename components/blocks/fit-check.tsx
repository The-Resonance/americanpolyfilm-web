import { Check, X } from "lucide-react";
import { Reveal } from "@/components/site/reveal";

/** The honest fit check: who we are for and who we are not, side by side. */
export function FitCheck({ good, notFit, footnote }: { good: string[]; notFit: string[]; footnote?: string }) {
  return (
    <div className="grid gap-px bg-border md:grid-cols-2">
      <Reveal className="bg-card p-8 md:p-12">
        <p className="label text-primary">A good fit</p>
        <ul className="mt-8 flex flex-col gap-5">
          {good.map((g) => (
            <li key={g} className="flex gap-4 text-[1.0625rem] leading-[1.5]">
              <Check aria-hidden className="mt-1 size-5 shrink-0 text-primary" strokeWidth={2} />
              {g}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={0.06} className="on-ink bg-ink p-8 text-ink-foreground md:p-12">
        <p className="label text-ink-muted">Not your supplier</p>
        <ul className="mt-8 flex flex-col gap-5">
          {notFit.map((g) => (
            <li key={g} className="flex gap-4 text-[1.0625rem] leading-[1.5]">
              <X aria-hidden className="mt-1 size-5 shrink-0 text-ink-muted" strokeWidth={2} />
              {g}
            </li>
          ))}
        </ul>
        {footnote ? <p className="mt-10 border-t border-ink-line pt-6 text-ink-muted">{footnote}</p> : null}
      </Reveal>
    </div>
  );
}
