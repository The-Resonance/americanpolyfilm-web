import { HeroVideo } from "@/components/blocks/hero-video";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { pages, primaryCta } from "@/lib/site";
import { TypeWord } from "./type-word";
import { sub, words } from "./data";


/*
 * After Aeye: the footage as a band across the top,
 * then on white the headline with the industry typing itself in brackets, and
 * the pitch and the ask in a column beside it. No text over the footage.
 */
export function H11Terminal() {
  return (
    <div className="bg-white">
      <div className="relative h-[clamp(12rem,30vw,22rem)] overflow-hidden bg-ink">
        <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
      </div>

      <div className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h1 className="display text-[clamp(2.125rem,1.1rem+3.6vw,4.5rem)] leading-[1.02] tracking-[-0.03em] lg:col-span-7">
          TPU film for
          <span className="block"><TypeWord words={words} /></span>
          made to order in the size you&nbsp;need.
        </h1>
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground">
            <span>Made in the USA</span>
            <span aria-hidden className="h-3 w-px bg-border" />
            <span>Made to order</span>
          </p>
          <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-[1.55] text-muted-foreground">{sub}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ActionLink href={pages.spec.href} tone="ink">{primaryCta.label}</ActionLink>
            <TextLink href={pages.checklist.href}>Download the spec checklist</TextLink>
          </div>
        </div>
      </div>

    </div>
  );
}
