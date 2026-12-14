import { HeroVideo } from "@/components/blocks/hero-video";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { CtaRow } from "./cta-row";
import { sub, words } from "./data";

/* A ruled grid of cells: the promise, the footage, the numbers and the sample ask, each in its own box. */
export function H09Bento() {
  return (
    <div className="bg-white py-6">
      <div className="shell grid gap-px bg-border p-px lg:grid-cols-12 lg:grid-rows-[auto_auto]">
        <div className="bg-white p-6 md:p-10 lg:col-span-7 lg:row-span-2">
          <h1 className="display text-[clamp(2.125rem,1.1rem+4.2vw,5rem)] leading-[1.02] tracking-[-0.03em]">
            TPU film for <RotatingWord words={words.map((w) => w + ",")} className="text-primary" />
            <span className="block">made to order in the size you&nbsp;need.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">{sub}</p>
          <CtaRow className="mt-9" />
        </div>
        <div className="relative min-h-[16rem] overflow-hidden bg-ink lg:col-span-5">
          <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
        </div>
        <div className="grid grid-cols-2 gap-px bg-border lg:col-span-5">
          <div className="bg-white p-6">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground">Thickness</p>
            <p className="num mt-3 text-[2rem] leading-none tracking-[-0.02em]">1 to 40 mil</p>
          </div>
          <div className="flex flex-col justify-between gap-6 bg-brand p-6 text-white">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-white/80">Samples</p>
            <p className="num text-[2rem] leading-none tracking-[-0.02em]">In 2 days</p>
            <p className="text-[0.875rem] leading-[1.4] text-white/85">In stock film, about two square yards to test.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
