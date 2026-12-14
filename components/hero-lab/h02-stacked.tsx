import { HeroVideo } from "@/components/blocks/hero-video";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { CtaRow } from "./cta-row";
import { SpecBand } from "./spec-band";
import { sub, words } from "./data";

/* Type first across the full width, then the footage as a wide, short strip under it. */
export function H02Stacked() {
  return (
    <div className="bg-white">
      <div className="shell pt-14">
        <h1 className="display max-w-[18ch] text-[clamp(2.5rem,1.2rem+5.6vw,7rem)] leading-[0.98] tracking-[-0.035em]">
          TPU film for <RotatingWord words={words.map((w) => w + ",")} className="text-primary" /> made to order in the size you&nbsp;need.
        </h1>
        <div className="mt-10 grid gap-8 border-t border-border pt-8 lg:grid-cols-12">
          <p className="max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground lg:col-span-6">{sub}</p>
          <CtaRow className="lg:col-span-6 lg:justify-end" />
        </div>
      </div>
      <div className="shell mt-12">
        <div className="relative aspect-[16/9] overflow-hidden bg-ink md:aspect-[21/7]">
          <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
        </div>
      </div>
      <SpecBand tone="plain" className="shell py-10" />
    </div>
  );
}
