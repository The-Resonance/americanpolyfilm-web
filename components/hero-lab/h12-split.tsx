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
 * the APi logo.
 */
const cut = "polygon(var(--cut) 0, 100% 0, 100% 100%, 0 100%, 0 var(--cut))";

export function H12Split() {
  return (
    <div className="bg-white px-3 pb-3 pt-3 md:px-4 md:pb-4 md:pt-4 lg:flex lg:h-[var(--hold-h,auto)] lg:min-h-[40rem] lg:flex-col">
      <div
        className="flex flex-1 flex-col bg-muted [--cut:2rem] md:[--cut:3rem] lg:[--cut:3.5rem]"
        style={{ clipPath: cut }}
      >
        <div className="shell grid w-full flex-1 content-center gap-10 pt-14 pb-10 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-[clamp(2rem,6dvh,4.5rem)]">
          <div className="lg:col-span-6">
            <h1 className="display text-[clamp(2.125rem,1.1rem+3vw,4rem)] lg:text-[min(clamp(2.125rem,1.1rem+3vw,4rem),8dvh)] leading-[1.02] tracking-[-0.03em]">
              TPU film for
              <span className="-mt-[0.08em] mb-[0.05em] block"><SwapRoll words={words} className="font-mono text-[0.9em] tracking-[-0.045em]" /></span>
              made to order in the size you&nbsp;need.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[1.0625rem] leading-[1.55] text-muted-foreground">{sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ActionLink href={pages.spec.href} tone="ink">{primaryCta.label}</ActionLink>
              <TextLink href={pages.checklist.href}>Download the spec checklist</TextLink>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink md:aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:h-[min(34rem,52dvh)]">
            <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
          </div>
        </div>

        <div className="shell w-full pb-6 md:pb-8 lg:pb-[clamp(1.5rem,4dvh,3rem)]">
          <dl className="grid grid-cols-2 border border-border bg-white md:grid-cols-4 xl:ml-[25%]">
            {specs.map((s, i) => (
              <div
                key={s.k}
                className={[
                  "px-5 py-4 md:px-6 md:py-5",
                  i % 2 === 1 ? "border-l border-border" : "",
                  i > 1 ? "border-t border-border md:border-t-0" : "",
                  i === 2 ? "md:border-l" : "",
                ].join(" ")}
              >
                <dt className="label text-muted-foreground">{s.k}</dt>
                <dd className="num display mt-2 whitespace-nowrap text-[1.25rem] leading-tight md:text-[1.5rem]">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
