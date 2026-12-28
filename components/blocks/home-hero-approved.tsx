import { HeroVideo } from "@/components/blocks/hero-video";
import { SpinBadge } from "@/components/blocks/spin-badge";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { SwapRoll } from "@/components/hero-lab/word-swaps";
import { words } from "@/components/hero-lab/data";
import { pages, primaryCta } from "@/lib/site";

/*
 * Home hero after the approved design study (Concept 02, Melt Strength), as
 * Lizzie asked on Dec 23: the big headline with the rotating industry on the
 * left, the line under it, the footage on the right with the two asks right
 * below it, and the spec box along the bottom right with the spinning badge
 * beside it. No text sits over the footage.
 */
const specs = [
  { k: "Thickness", v: "1 to 40 mil" },
  { k: "Width", v: "Up to 100 in" },
  { k: "Hardness", v: "70A to 95A" },
  { k: "Samples", v: "In 2 days" },
];

export function HomeHeroApproved({ media }: { media?: React.ReactNode }) {
  return (
    <section aria-label="Introduction" className="shell bg-white pt-6 md:pt-8">
      <div className="grid gap-8 bg-muted p-6 md:p-10 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10 lg:p-14">
        <div className="flex flex-col lg:col-span-7">
          <h1 className="display text-[clamp(2.375rem,1.2rem+3.6vw,5rem)] leading-[1] tracking-[-0.035em]">
            TPU film made to order for
            <span className="mt-[0.06em] block">
              <SwapRoll words={words} className="font-mono text-[0.86em] tracking-[-0.045em]" />
            </span>
          </h1>
          <p className="mt-8 max-w-[26ch] text-[clamp(1.25rem,1rem+0.8vw,1.625rem)] leading-[1.3] tracking-[-0.01em]">
            A film supplier shouldn&apos;t be the reason a build date&nbsp;slips.
          </p>
        </div>

        <div className="flex flex-col lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
            {media ?? <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-0 lg:bg-white lg:p-5 lg:px-6">
            <ActionLink href={pages.spec.href} tone="ink" className="w-full sm:w-auto">{primaryCta.label}</ActionLink>
            <TextLink href={pages.checklist.href}>Get the spec checklist</TextLink>
          </div>
        </div>

        <div className="hidden items-end lg:col-span-4 lg:flex">
          <SpinBadge />
        </div>
        <dl className="grid border border-border bg-white sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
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
    </section>
  );
}
