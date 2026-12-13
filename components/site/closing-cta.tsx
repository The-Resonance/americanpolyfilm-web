import Link from "next/link";
import { primaryCta } from "@/lib/site";

/**
 * The closing ask before the footer: an electric blue panel on navy with the
 * top left corner cut on the same slant as the APi mark. Headline, one line of
 * proof and a single white button. It sits on every page.
 */
export function ClosingCta() {
  return (
    <section aria-labelledby="closing-heading" className="on-ink bg-ink px-3 pt-3 md:px-5 md:pt-5">
      <div className="bg-brand text-white [clip-path:polygon(2.5rem_0,100%_0,100%_100%,0_100%,0_2.5rem)] md:[clip-path:polygon(5rem_0,100%_0,100%_100%,0_100%,0_5rem)]">
        <div className="grid gap-10 px-6 pb-10 pt-20 md:px-14 md:pb-16 md:pt-28 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="closing-heading" className="display text-balance text-[clamp(2.5rem,1.6rem+3.4vw,5rem)] leading-[1] tracking-[-0.03em] lg:col-span-5">
            The film shows up. The date holds.
          </h2>
          <p className="max-w-[40ch] text-pretty text-[1.0625rem] leading-[1.55] text-white/85 lg:col-span-4 lg:col-start-7">
            The program gets film in the run size it needs, on the day it planned for, from people who pick up the phone.
          </p>
          <div className="lg:col-span-2 lg:col-start-11 lg:justify-self-end">
            <Link
              href={primaryCta.href}
              className="inline-flex h-14 items-center whitespace-nowrap bg-white px-7 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-brand transition-colors hover:bg-ink hover:text-white"
            >
              {primaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
