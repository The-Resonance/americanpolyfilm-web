import { pages } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { HeroVideo } from "@/components/blocks/hero-video";

const specs = [
  { label: "Thickness", value: "1 to 40 mil", note: "25 µm to 1 mm" },
  { label: "Width", value: "Up to 100 in", note: "Blown film" },
  { label: "Hardness", value: "70 to 95 A", note: "Shore A scale" },
  { label: "Production run", value: "From 1,500 lb", note: "Samples in 2 days" },
];

/**
 * Home hero, built the way Hadrian builds pages: a sheet of cells on one
 * grid. Headline and ask on top, the film in a framed cell, and the four
 * specs a buyer screens on attached under it as cells of the same table.
 */
export function HomeHero() {
  return (
    <section data-bg="#020e1d" className="on-ink bg-ink text-ink-foreground">
      <div className="shell pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-8">
            <h1 data-fx="lines" className="display text-[length:var(--fs-display)] leading-[0.98] text-white">
              <span className="block overflow-hidden pb-[0.04em]">
                <span data-line className="block">TPU film,</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span data-line className="block">made to order.</span>
              </span>
            </h1>
            <p className="display mt-4 max-w-[20ch] text-balance text-[length:var(--fs-h2)] leading-[1.05] text-white/45">From your first sample to full production.</p>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-2">
            <p className="max-w-[34ch] text-[length:var(--fs-lead)] leading-[1.45] text-ink-foreground/85">
              The real question is which supplier will make your film, in your quantity, and still pick up the phone. We will.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ActionLink href={pages.spec.href} tone="light" size="lg">
                Request samples
              </ActionLink>
              <TextLink href={pages.spec.href} className="text-white">
                Production quote
              </TextLink>
            </div>
            <p className="mt-6 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-white/55">ISO 9001:2015 · Branford, CT · Since 1998</p>
          </Reveal>
        </div>

        {/* The sheet: film in a framed cell, specs as the row under it */}
        <Reveal delay={0.2} className="mt-14 border border-white/15 md:mt-20">
          <div className="relative aspect-square overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
            <HeroVideo src="/media/hero-film.mp4" poster="/media/hero-film-poster.jpg" />
          </div>
          <dl className="grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
            {specs.map((s, i) => (
              <div
                key={s.label}
                className={`p-4 md:p-6 ${i % 2 === 0 ? "border-r border-white/15" : ""} ${i < 2 ? "max-lg:border-b max-lg:border-white/15" : ""} ${i === 1 ? "lg:border-r lg:border-white/15" : ""} ${i === 3 ? "" : "lg:border-r lg:border-white/15"}`}
              >
                <dt className="label text-white/55">{s.label}</dt>
                <dd className="num mt-3 font-mono text-[length:var(--fs-lead)] uppercase leading-tight text-white">{s.value}</dd>
                <dd className="mt-1 font-mono text-[0.75rem] text-white/55">{s.note}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
