import { HeroVideo } from "@/components/blocks/hero-video";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { CtaRow } from "./cta-row";
import { sub, words } from "./data";

const rows = [
  ["Material", "TPU film, Shore A"],
  ["Thickness", "1 to 40 mil"],
  ["Width", "Up to 100 in, blown"],
  ["Flat die", "Up to 30 in, matte"],
  ["Color", "Clear or matched"],
  ["Samples", "Ship in 2 days"],
  ["Made in", "Branford, CT"],
];

/* The hero as a spec sheet: the promise on the left, a ruled datasheet with the footage on the right. */
export function H07Datasheet() {
  return (
    <div className="bg-white">
      <div className="shell grid gap-12 py-14 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-center lg:col-span-7">
          <h1 className="display text-[clamp(2.125rem,1.1rem+4.2vw,5rem)] leading-[1.02] tracking-[-0.03em]">
            TPU film for <RotatingWord words={words.map((w) => w + ",")} className="text-primary" />
            <span className="block">made to order in the size you&nbsp;need.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">{sub}</p>
          <CtaRow className="mt-9" />
        </div>
        <div className="border border-ink lg:col-span-5">
          <div className="flex items-center justify-between border-b border-ink px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.08em]">
            <span>APi spec sheet</span><span className="text-primary">Rev. 2026</span>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden bg-ink">
            <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
          </div>
          <dl>
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] border-t border-border px-4 py-2.5 text-[0.9375rem]">
                <dt className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-muted-foreground">{k}</dt>
                <dd className="num">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
