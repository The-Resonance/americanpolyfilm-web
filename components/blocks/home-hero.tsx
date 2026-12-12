import { pages } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { ElasticFilm } from "@/components/blocks/elastic-film";
import { DimensionLine } from "@/components/elements/dimension-line";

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
    <section className="on-ink text-ink-foreground">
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

        {/* The sheet: the film itself in a framed cell, drawn like a blueprint, specs as the row under it */}
        <Reveal delay={0.2} className="mt-14 md:mt-20">
          <DimensionLine label="Width, up to 100 in" className="mb-3 text-film/80" />
          <div className="relative border border-white/15">
          <div className="relative aspect-square overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
            <ElasticFilm poster="/media/hero-film-poster.jpg" video="/media/hero-film.mp4" className="absolute inset-0 h-full w-full cursor-crosshair" />
            <p className="pointer-events-none absolute left-4 top-4 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-white/70 [text-shadow:0_1px_10px_rgba(2,14,29,0.8)] md:left-6 md:top-6">Fig. 01 · Blown TPU film</p>
            <p className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2.5 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-white/80 [text-shadow:0_1px_10px_rgba(2,14,29,0.8)] md:bottom-6 md:left-6">
              <span aria-hidden className="relative flex size-2.5"><span className="absolute inset-0 animate-ping rounded-full bg-film/60 motion-reduce:hidden" /><span className="relative size-2.5 rounded-full bg-film" /></span>
              <span className="sm:hidden">Touch the film</span>
              <span className="hidden sm:inline">Push the film</span>
            </p>
            <p className="num pointer-events-none absolute bottom-4 right-4 hidden font-mono text-[0.75rem] uppercase tracking-[0.06em] text-white/70 [text-shadow:0_1px_10px_rgba(2,14,29,0.8)] sm:block md:bottom-6 md:right-6">41.28° N · 72.82° W</p>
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
