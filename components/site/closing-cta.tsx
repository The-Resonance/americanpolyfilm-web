import Image from "next/image";
import Link from "next/link";
import { pages, primaryCta } from "@/lib/site";

/**
 * The closing ask before the footer, after Semrush's CTA (A1): a centered
 * headline, one line and two buttons on the brand's folded blue film, with a
 * band of fine vertical strands rising from the bottom edge in film blue.
 */
export function ClosingCta() {
  return (
    <section aria-labelledby="closing-heading" className="on-ink bg-ink px-3 pt-3 md:px-5 md:pt-5">
      <div className="relative isolate overflow-hidden text-white">
        <Image src="/media/film-navy.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[62%_45%] saturate-[1.15] brightness-[1.35]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(2,14,29,0.25)_0%,rgba(2,14,29,0.25)_35%,rgba(2,14,29,0.5)_80%)]" />
        {/* Fine strands rising from the bottom, like film streaks, fading upward */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-[38%] bg-[repeating-linear-gradient(90deg,rgba(99,196,244,0.55)_0_1px,transparent_1px_7px)] [mask-image:linear-gradient(to_top,black,transparent)]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1.5 bg-brand" />

        <div className="mx-auto flex max-w-[56rem] flex-col items-center px-6 py-24 text-center md:py-36">
          <h2 id="closing-heading" className="display text-balance text-[clamp(2.5rem,1.6rem+3.4vw,5rem)] leading-[1] tracking-[-0.03em]">
            The film shows up. The date holds.
          </h2>
          <p className="mt-6 max-w-[42ch] text-pretty text-[1.0625rem] leading-[1.55] text-white/85 md:text-[1.1875rem]">
            The program gets film in the run size it needs, on the day it planned for, from people who pick up the phone.
          </p>
          <div className="mt-10 flex w-full max-w-[20rem] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
            <Link
              href={primaryCta.href}
              className="inline-flex h-14 items-center justify-center bg-white px-7 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink transition-colors hover:bg-brand hover:text-white"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={pages.spec.href}
              className="inline-flex h-14 items-center justify-center px-7 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)] transition-colors hover:bg-white/10"
            >
              Request samples
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
