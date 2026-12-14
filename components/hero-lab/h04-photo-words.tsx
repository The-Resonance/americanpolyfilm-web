"use client";

import { RotatingWord } from "@/components/blocks/rotating-word";
import { CtaRow } from "./cta-row";
import { SpecBand } from "./spec-band";
import { SwapImage } from "./swap-image";
import { industries, sub, words } from "./data";
import { useCycle } from "./use-cycle";

/* Small plant photos set between the words, the second one changing with the industry. */
export function H04PhotoWords() {
  const [i] = useCycle(industries.length);
  const tile = "inline-block size-[0.82em] translate-y-[0.08em] align-baseline";
  return (
    <div className="bg-white">
      <div className="shell py-16 md:py-20">
        <h1 className="display text-[clamp(2.375rem,1.1rem+5vw,6rem)] leading-[1.04] tracking-[-0.035em]">
          TPU film <SwapImage src="/media/rolls.webp" alt="" className={tile} sizes="100px" /> for{" "}
          <SwapImage src={industries[i].img} alt={industries[i].alt} className={tile} sizes="100px" />{" "}
          <RotatingWord words={words.map((w) => w + ",")} index={i} className="text-primary" />
          <span className="block">made to order in the size you&nbsp;need.</span>
        </h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <p className="max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground lg:col-span-6">{sub}</p>
          <CtaRow className="lg:col-span-6 lg:justify-end" />
        </div>
      </div>
      <div className="bg-brand"><SpecBand className="shell py-8" /></div>
    </div>
  );
}
