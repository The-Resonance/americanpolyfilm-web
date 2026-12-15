import Link from "next/link";
import { pages, primaryCta } from "@/lib/site";
import { HeroVideo } from "@/components/blocks/hero-video";

/**
 * The closing ask before the footer, after Semrush's CTA (A1): a centered
 * headline, one line and two buttons over the folded blue film, in motion
 * (full HD footage, muted and looping, no controls).
 */
export function ClosingCta() {
  return (
    <section aria-labelledby="closing-heading" className="on-ink bg-ink px-3 pt-3 md:px-5 md:pt-5">
      <div className="relative isolate overflow-hidden text-white">
        <div className="absolute inset-0 -z-20">
          <HeroVideo src="/media/cta-film.mp4" poster="/media/cta-film-poster.jpg" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(2,14,29,0.55)_0%,rgba(2,14,29,0.35)_55%,rgba(2,14,29,0.6)_100%)]" />
        <div className="mx-auto flex max-w-[56rem] flex-col items-center px-6 py-24 text-center md:py-36">
          <h2 id="closing-heading" className="display text-balance text-[clamp(2.5rem,1.6rem+3.4vw,5rem)] leading-[1] tracking-[-0.03em]">
            We&apos;re on time so your date holds.
          </h2>
          <p className="mt-6 max-w-[42ch] text-pretty text-[1.0625rem] leading-[1.55] text-white/85 md:text-[1.1875rem]">
            Your team gets film in the run size it needs, on the day it planned for, from people who pick up the phone.
          </p>
          <div className="mt-10 flex w-full max-w-[20rem] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
            <Link
              href={primaryCta.href}
              className="inline-flex h-14 items-center justify-center bg-white px-7 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink transition-colors hover:bg-brand hover:text-white"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={pages.checklist.href}
              className="inline-flex h-14 items-center justify-center px-7 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)] transition-colors hover:bg-white/10"
            >
              Download the spec checklist
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
