import { HeroVideo } from "@/components/blocks/hero-video";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { pages, primaryCta } from "@/lib/site";
import { SwapRoll } from "./word-swaps";
import { sub, words } from "./data";
import { SpinBadge } from "@/components/blocks/spin-badge";


/*
 * After Aeye: the footage as a band across the top,
 * then on white the headline with the industry word rolling up in blue, and
 * the pitch and the ask in a column beside it. No text over the footage.
 */
export function H11Terminal() {
  return (
    <div className="bg-white lg:flex lg:h-[var(--hold-h,auto)] lg:min-h-[34rem] lg:flex-col">
      <div className="relative h-[clamp(12rem,30vw,22rem)] overflow-hidden bg-ink lg:h-auto lg:min-h-40 lg:flex-1">
        <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
      </div>

      <div className="shell grid w-full shrink-0 gap-10 py-14 md:py-20 lg:grid-cols-12 lg:py-[clamp(3rem,9dvh,6.5rem)] lg:items-end lg:gap-12">
        <h1 className="display text-[clamp(2.125rem,1.1rem+3.6vw,4.5rem)] lg:text-[min(clamp(2.125rem,1.1rem+3.6vw,4.5rem),8.5dvh)] leading-[1.02] tracking-[-0.03em] lg:col-span-7">
          TPU film for
          <span className="-mt-[0.08em] mb-[0.05em] block"><SwapRoll words={words} className="font-mono text-[0.9em] tracking-[-0.045em]" /></span>
          made to order in the size you&nbsp;need.
        </h1>
        <div className="lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:gap-8 lg:self-stretch">
          {/* Pete's badge from the design study, in the empty top of this column (desktop) */}
          <SpinBadge className="hidden lg:grid lg:self-end" />
          <div>
          <p className="max-w-[46ch] text-[1.0625rem] leading-[1.55] text-muted-foreground">{sub}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ActionLink href={pages.spec.href} tone="ink">{primaryCta.label}</ActionLink>
            <TextLink href={pages.checklist.href}>Download the spec checklist</TextLink>
          </div>
          </div>
        </div>
      </div>

    </div>
  );
}
