import { HeroVideo } from "@/components/blocks/hero-video";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { CtaRow } from "./cta-row";
import { sub, words } from "./data";

/* Centered statement, the industry word set in a solid electric blue block like a highlighter. */
export function H03Centered() {
  return (
    <div className="bg-ice/50">
      <div className="shell flex flex-col items-center py-16 text-center md:py-24">
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-muted-foreground">Made to order in Branford, Connecticut</p>
        <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.125rem,1.1rem+4.2vw,5rem)] leading-[1.02] tracking-[-0.03em]">
          TPU film for <RotatingWord words={words} className="bg-primary px-[0.18em] text-white" /> made to order.
        </h1>
        <p className="mt-6 max-w-[52ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">{sub}</p>
        <CtaRow className="mt-9 justify-center" />
      </div>
      <div className="shell pb-16">
        <div className="relative aspect-[16/9] overflow-hidden bg-ink md:aspect-[2.4/1]">
          <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
        </div>
      </div>
    </div>
  );
}
