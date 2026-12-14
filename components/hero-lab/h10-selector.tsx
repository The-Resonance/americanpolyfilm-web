"use client";

import { RotatingWord } from "@/components/blocks/rotating-word";
import { cn } from "@/lib/utils";
import { CtaRow } from "./cta-row";
import { SwapImage } from "./swap-image";
import { industries, sub, words } from "./data";
import { useCycle } from "./use-cycle";

/* The headline cycles on its own, and the industry list beside it lets a buyer jump straight to theirs. */
export function H10Selector() {
  const [i, setI] = useCycle(industries.length, 3200);
  return (
    <div className="bg-white">
      <div className="shell grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1 className="display text-[clamp(2.125rem,1.1rem+4.2vw,5rem)] leading-[1.02] tracking-[-0.03em]">
            TPU film for <RotatingWord words={words.map((w) => w + ",")} index={i} className="text-primary" />
            <span className="block">made to order in the size you&nbsp;need.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">{sub}</p>
          <CtaRow className="mt-9" />
        </div>
        <div className="grid gap-4 sm:grid-cols-[12rem_1fr] lg:col-span-6">
          <ul className="flex flex-wrap gap-2 sm:flex-col sm:gap-0 sm:border-t sm:border-border">
            {industries.map((d, n) => (
              <li key={d.word}>
                <button
                  type="button"
                  onClick={() => setI(n)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 border border-border px-3 py-2 text-left text-[0.9375rem] first-letter:uppercase transition-colors sm:border-0 sm:border-b sm:px-0 sm:py-3",
                    n === i ? "text-primary" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {d.word}
                  <span className={cn("hidden size-1.5 bg-primary transition-opacity sm:block", n === i ? "opacity-100" : "opacity-0")} />
                </button>
              </li>
            ))}
          </ul>
          <SwapImage src={industries[i].img} alt={industries[i].alt} className="aspect-[4/5] sm:aspect-auto sm:min-h-[26rem]" />
        </div>
      </div>
    </div>
  );
}
