import { HeroVideo } from "@/components/blocks/hero-video";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { pages, primaryCta } from "@/lib/site";
import { TypeWord } from "./type-word";
import { Ticker } from "./ticker";
import { sub, words } from "./data";

const tick = ["Made to order in Branford, Connecticut", "1 to 40 mil", "Up to 100 inches wide", "Shore A", "Samples in 2 days", "Family run since 1998"];
const steps = ["Sample", "Test on your line", "Production run"];

/*
 * After Aeye: the footage as a band across the top with a mono ticker under it,
 * then on white the headline with the industry typing itself in brackets, the
 * pitch and the ask in a column beside it, a row of logo cells and a dotted
 * strip that traces the path from sample to production. No text over the footage.
 */
export function H11Terminal() {
  return (
    <div className="bg-white">
      <div className="relative h-[clamp(12rem,30vw,22rem)] overflow-hidden bg-ink">
        <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
      </div>
      <Ticker items={tick} />

      <div className="shell grid gap-10 pt-12 md:pt-16 lg:grid-cols-12 lg:items-end lg:gap-12">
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

      <div className="shell mt-12 pb-14">
        <ul className="grid grid-cols-2 border-l border-t border-border sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className="grid h-20 place-items-center border-b border-r border-border font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground/70">
              Customer logo
            </li>
          ))}
        </ul>
        <div
          className="flex flex-col items-center justify-center gap-x-4 gap-y-2 border-x md:flex-row border-b border-border px-6 py-10 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-primary md:text-[0.9375rem]"
          style={{ backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)", backgroundSize: "12px 12px" }}
        >
          <span className="hidden text-muted-foreground md:inline">···&nbsp;&gt;</span>
          {steps.map((s, i) => (
            <span key={s} className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
              {i > 0 ? <span aria-hidden className="rotate-90 md:rotate-0">→</span> : null}
              <span className="bg-white px-1">{s}</span>
            </span>
          ))}
          <span className="hidden text-muted-foreground md:inline">&lt;&nbsp;···</span>
        </div>
      </div>
    </div>
  );
}
