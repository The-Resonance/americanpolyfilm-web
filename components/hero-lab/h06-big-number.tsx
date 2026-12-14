import { HeroVideo } from "@/components/blocks/hero-video";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { CtaRow } from "./cta-row";
import { sub, words } from "./data";

/* The range is the hero: 1 to 40 mil set huge on electric blue, the promise beside it. */
export function H06BigNumber() {
  return (
    <div className="grid bg-white lg:grid-cols-12">
      <div className="flex flex-col justify-between bg-brand p-6 text-white md:p-10 lg:col-span-5 lg:self-start lg:min-h-[44rem]">
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-white/80">Gauge, made to order</p>
        <p className="num mt-16 text-[clamp(5rem,2rem+12vw,13rem)] leading-[0.82] tracking-[-0.05em]">
          1<span className="mx-[0.06em] align-[0.5em] font-mono text-[0.16em] tracking-[0.08em] text-white/75">TO</span>40
        </p>
        <p className="mt-4 font-mono text-[0.875rem] uppercase tracking-[0.08em]">mil · up to 100 in wide · Shore A</p>
      </div>
      <div className="flex flex-col gap-10 p-6 md:p-10 lg:col-span-7 lg:p-14">
        <h1 className="display text-[clamp(2.125rem,1.1rem+4.2vw,5rem)] leading-[1.02] tracking-[-0.03em]">
          TPU film for <RotatingWord words={words.map((w) => w + ",")} className="text-primary" />
          <span className="block">made to order in the size you&nbsp;need.</span>
        </h1>
        <p className="max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">{sub}</p>
        <CtaRow />
        <div className="relative aspect-[21/9] overflow-hidden bg-ink">
          <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
        </div>
      </div>
    </div>
  );
}
