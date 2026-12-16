import { HeroVideo } from "@/components/blocks/hero-video";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { pages, primaryCta } from "@/lib/site";
import { SwapRoll } from "./word-swaps";
import { specs, sub, words } from "./data";

/*
 * After Pete's homepage concept (Frost Line), approved by John on Dec 16:
 * the headline, the pitch and the ask on the left, the footage large on the
 * right, and the spec readout along the bottom, set in from the left.
 * The panel's top left corner is cut at 45 degrees, the slant of the A in
 * the APi logo. The panel's edges line up with the logo and the menu, and
 * one measure (--pad) sets the space on every side of its content and
 * between the rows, so it stays even.
 */
const cut = "polygon(var(--cut) 0, 100% 0, 100% 100%, 0 100%, 0 var(--cut))";

export function H12Split() {
  return (
    <div className="shell bg-white pt-6 md:pt-8 lg:flex lg:h-[var(--hold-h,auto)] lg:min-h-[40rem] lg:flex-col">
      <div
        className="flex w-full flex-1 flex-col gap-[var(--pad)] bg-muted p-[var(--pad)] pt-[calc(var(--cut)+1rem)] lg:pt-[var(--pad)] [--pad:1.5rem] md:[--pad:2rem] lg:[--pad:3rem] [--cut:2rem] md:[--cut:3rem] lg:[--cut:3.5rem]"
        style={{ clipPath: cut }}
      >
        <div className="grid flex-1 gap-[var(--pad)] lg:grid-cols-2 lg:items-stretch">
          <div className="flex flex-col lg:justify-between lg:gap-8">
            <h1 className="display text-[clamp(2.125rem,1.1rem+3vw,4rem)] lg:text-[min(clamp(2.125rem,1.1rem+3vw,4rem),8dvh)] leading-[1.02] tracking-[-0.03em]">
              TPU film for
              <span className="-mt-[0.08em] mb-[0.05em] block"><SwapRoll words={words} className="font-mono text-[0.9em] tracking-[-0.045em]" /></span>
              made to order in the size you&nbsp;need.
            </h1>
            <div className="mt-6 lg:mt-0">
              <p className="max-w-[46ch] text-[1.0625rem] leading-[1.55] text-muted-foreground">{sub}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <ActionLink href={pages.spec.href} tone="ink" className="w-full sm:w-auto">{primaryCta.label}</ActionLink>
                <TextLink href={pages.checklist.href}>Download the spec checklist</TextLink>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink md:aspect-[16/10] lg:aspect-auto lg:min-h-[20rem]">
            <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
          </div>
        </div>

        {/* Phones: one row per spec, label left and value right. From sm: a 2 by 2 grid, from lg: one row of 4. */}
        <dl className="grid border border-border bg-white sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((s, i) => (
            <div
              key={s.k}
              className={[
                "flex items-baseline justify-between gap-4 px-5 py-4 sm:block md:px-6 md:py-5",
                i > 0 ? "border-t border-border" : "",
                i === 1 ? "sm:border-t-0" : "",
                i % 2 === 1 ? "sm:border-l" : "",
                i > 1 ? "lg:border-t-0" : "",
                i === 2 ? "lg:border-l" : "",
              ].join(" ")}
            >
              <dt className="label text-muted-foreground">{s.k}</dt>
              <dd className="num display text-nowrap text-[1.125rem] leading-tight sm:mt-2 sm:text-[1.25rem] md:text-[1.5rem]">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
