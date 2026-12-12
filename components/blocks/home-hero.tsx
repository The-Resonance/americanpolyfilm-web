import Image from "next/image";
import { pages } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { HeroVideo } from "@/components/blocks/hero-video";
import { ResistanceMarks } from "@/components/elements/spec-readout";
import { Seal } from "@/components/elements/seal";

const specs = [
  { label: "Thickness", value: "1 to 40 mil", note: "25 µm to 1 mm" },
  { label: "Hardness", value: "70 to 95 A", note: "Shore A scale" },
  { label: "Width", value: "Up to 100 in", note: "Blown film" },
];

/**
 * The approved homepage from the Melt Strength concept (Figma, laptop
 * mockup): the film render full bleed, a light headline on the left, the seal
 * bottom left, and on the right a white card with a plant photo and the two
 * asks sitting on the electric blue spec panel.
 */
export function HomeHero() {
  return (
    <section className="on-ink relative overflow-hidden bg-ink text-white">
      <HeroVideo src="/media/hero-film.mp4" poster="/media/hero-film-poster.jpg" controlClassName="right-[var(--gutter)] top-6" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(100deg,rgba(2,14,29,0.72)_0%,rgba(2,14,29,0.35)_42%,rgba(2,14,29,0)_70%)]" />

      <div className="shell relative grid min-h-[calc(100svh-4rem)] gap-12 pb-20 pt-16 md:min-h-[calc(100svh-72px)] md:pt-24 lg:grid-cols-12 lg:gap-8 lg:pb-0">
        <div className="flex flex-col lg:col-span-6 lg:pb-16">
          <Reveal>
            <h1 className="display text-[length:var(--fs-display)] leading-[0.98] tracking-[-0.03em]">TPU film, made to order.</h1>
            <p className="display mt-5 max-w-[19ch] text-[length:var(--fs-h3)] leading-[1.3] tracking-[-0.01em] text-white/70">From your first sample to full production.</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 max-w-[38ch]">
            <p className="text-[length:var(--fs-lead)] leading-[1.5] text-white/85">
              The real question is which supplier will make your film, in your quantity, and still pick up the phone. We will.
            </p>
          </Reveal>
          <Seal className="mt-auto hidden w-24 pt-12 text-white/80 lg:block" />
        </div>

        {/* The card on the spec panel, as in the Figma homepage */}
        <Reveal delay={0.18} className="self-end lg:col-span-6 lg:col-start-7">
          <div className="ml-auto max-w-[560px] bg-white p-3 text-ink [--primary-foreground:#ffffff] [--primary:#0066dd]">
            <div className="relative aspect-[16/9] overflow-hidden bg-ice">
              <Image src="/media/line.webp" alt="The blown film line on the floor in Branford" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="photo-grade object-cover" />
              <div aria-hidden className="photo-tint" />
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-2 pb-2 pt-4">
              <ActionLink href={pages.spec.href} tone="primary">
                Request samples
              </ActionLink>
              <TextLink href={pages.spec.href}>Production quote</TextLink>
            </div>
          </div>

          <div className="mt-0 bg-brand px-6 py-7 text-white md:px-8 lg:-mr-[var(--gutter)] lg:pr-[var(--gutter)]">
            <div className="flex flex-col gap-7 md:flex-row md:items-start md:gap-0">
              <p className="font-mono text-[0.8125rem] uppercase leading-[1.35] tracking-[0.02em] md:w-[8.5rem] md:shrink-0">
                TPU film made
                <br />
                to order
                <br />
                Branford, CT
              </p>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-5 md:flex md:gap-0">
                {specs.map((s) => (
                  <div key={s.label} className="md:border-l-[3px] md:border-white md:px-4">
                    <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.04em] text-white/75">{s.label}</dt>
                    <dd className="num mt-1 whitespace-nowrap font-mono text-[1rem] leading-tight">{s.value}</dd>
                    <dd className="mt-0.5 font-mono text-[0.6875rem] text-white/75">{s.note}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-5">
              <ResistanceMarks className="text-white" />
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.04em] text-white/75">ISO 9001:2015</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
