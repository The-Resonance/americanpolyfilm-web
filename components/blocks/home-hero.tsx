import Image from "next/image";
import Link from "next/link";
import { pages } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { HeroVideo } from "@/components/blocks/hero-video";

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
      {/* Phones: the footage is 720p, so it plays as a 4:3 band at near native size
          (sharp) with the words on navy under it. From tablet up it fills the screen. */}
      <section className="on-ink relative -mt-16 overflow-hidden bg-ink text-white md:-mt-[72px] md:h-[100svh] md:min-h-[680px]">
        <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
          <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0.5)_0%,rgba(2,14,29,0)_30%)] md:bg-[linear-gradient(180deg,rgba(2,14,29,0.45)_0%,rgba(2,14,29,0)_22%,rgba(2,14,29,0)_45%,rgba(2,14,29,0.72)_100%)]" />
        </div>

        <div className="shell relative flex flex-col gap-8 pb-10 pt-8 md:absolute md:inset-x-0 md:bottom-0 md:flex-row md:items-end md:justify-between md:pb-14 md:pt-0">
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
              className="group flex w-full items-stretch gap-4 border-t border-white/15 pt-6 transition-colors md:w-[22rem] md:border-t-0 md:bg-ink/70 md:p-3 md:backdrop-blur-md md:hover:bg-ink/85"
            >
              <span className="flex flex-1 flex-col justify-between py-1 md:pl-1">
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

      {/* The sentence, then the specs ruled like a datasheet on the white page */}
      <section className="bg-white text-ink">
        <div className="shell py-20 md:py-28">
          <p className="display max-w-[30ch] text-[clamp(1.5rem,1.1rem+1.3vw,2.25rem)] leading-[1.2] tracking-[-0.015em]">
            The real question is which supplier will make your film, in your quantity, and still pick up the phone. <span className="text-ink/40">We will.</span>
          </p>
          {/* The specs as a datasheet row: mono label, value, note, ruled like a TDS */}
          <dl className="mt-14 border-y border-ink md:mt-20 md:grid md:grid-cols-4">
            {[...specs, { label: "Production run", value: "From 1,500 lb", note: "Samples in 2 days" }].map((s) => (
              <div key={s.label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-baseline gap-4 border-b border-border py-5 last:border-b-0 md:flex md:flex-col md:gap-0 md:border-b-0 md:border-l md:px-6 md:py-8 md:first:border-l-0 md:first:pl-0">
                <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted-foreground">{s.label}</dt>
                <dd className="md:mt-10">
                  <span className="display num block text-[1.5rem] leading-none tracking-[-0.02em] md:text-[clamp(1.75rem,1.1rem+1.4vw,2.75rem)]">{s.value}</span>
                  <span className="mt-2 block text-[0.8125rem] text-brand md:mt-4">{s.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
