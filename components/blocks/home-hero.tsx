import Image from "next/image";
import Link from "next/link";
import { pages } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { HeroVideo } from "@/components/blocks/hero-video";
import { ResistanceMarks } from "@/components/elements/spec-readout";

const specs = [
  { label: "Thickness", value: "1 to 40 mil", note: "25 µm to 1 mm" },
  { label: "Hardness", value: "70 to 95 A", note: "Shore A scale" },
  { label: "Width", value: "Up to 100 in", note: "Blown film" },
];

/**
 * Home hero after the T1 Energy reference: real footage of the line full
 * screen, the header floating over it, the headline set light at the bottom
 * left with one ask, and a small card bottom right that leads to the
 * checklist. Square corners, as in the APi brand. Under it, the electric blue
 * spec band from the Melt Strength boards.
 */
export function HomeHero() {
  return (
    <>
      <section className="on-ink relative -mt-16 h-[100svh] min-h-[600px] overflow-hidden bg-ink text-white md:-mt-[72px] md:min-h-[680px]">
        <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0.45)_0%,rgba(2,14,29,0)_22%,rgba(2,14,29,0)_45%,rgba(2,14,29,0.72)_100%)]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0)_30%,rgba(2,14,29,0.55)_55%,rgba(2,14,29,0.6)_100%)] md:hidden" />

        <div className="shell absolute inset-x-0 bottom-0 flex flex-col gap-8 pb-8 md:flex-row md:items-end md:justify-between md:pb-14">
          <Reveal className="max-w-[44rem]">
            <h1 className="display text-[length:var(--fs-display)] leading-[1] tracking-[-0.03em] md:text-[clamp(3rem,1.4rem+3.6vw,5.25rem)]">TPU film, made to order.</h1>
            <p className="mt-4 text-[length:var(--fs-lead)] leading-[1.45] text-white/80">From your first sample to full production.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ActionLink href={pages.spec.href} tone="light">
                Request samples
              </ActionLink>
              <TextLink href={pages.spec.href} className="text-white">
                Production quote
              </TextLink>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="shrink-0">
            <Link
              href={pages.checklist.href}
              className="group flex w-full items-stretch gap-4 bg-ink/70 p-3 backdrop-blur-md transition-colors hover:bg-ink/85 md:w-[22rem]"
            >
              <span className="flex flex-1 flex-col justify-between py-1 pl-1">
                <span className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-white/80">
                  <span aria-hidden className="size-1.5 bg-white" />
                  Checklist
                </span>
                <span className="mt-3 text-[0.9375rem] leading-[1.35] text-white decoration-1 underline-offset-4 group-hover:underline">
                  {pages.checklist.question}
                </span>
              </span>
              <span className="relative block aspect-square w-24 shrink-0 overflow-hidden bg-ice">
                <Image src="/media/film-light.webp" alt="" fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* The spec band from the brand boards */}
      <section className="bg-brand text-white">
        <div className="shell grid gap-10 py-12 md:py-14 lg:grid-cols-12 lg:items-start lg:gap-8">
          <p className="max-w-[36ch] text-[length:var(--fs-lead)] leading-[1.5] lg:col-span-5">
            The real question is which supplier will make your film, in your quantity, and still pick up the phone. We will.
          </p>
          <div className="lg:col-span-7">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-0">
              {specs.map((s) => (
                <div key={s.label} className="sm:border-l-[3px] sm:border-white sm:px-5">
                  <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.04em] text-white/80">{s.label}</dt>
                  <dd className="num mt-1 whitespace-nowrap font-mono text-[length:var(--fs-lead)] leading-tight">{s.value}</dd>
                  <dd className="mt-0.5 font-mono text-[0.6875rem] text-white/80">{s.note}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/30 pt-5">
              <ResistanceMarks className="text-white" />
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.04em] text-white/80">ISO 9001:2015 · Branford, CT</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
