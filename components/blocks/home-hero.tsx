import { BrandBars } from "@/components/elements/brand-bars";
import { pages, primaryCta } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { HeroVideo } from "@/components/blocks/hero-video";
import { ResistanceMarks, SpecReadout } from "@/components/elements/spec-readout";
import { Seal } from "@/components/elements/seal";

const markets = ["medical devices.", "industrial parts.", "textile laminates.", "outdoor gear.", "inflatables.", "defense programs."];

/**
 * Home hero. One cinematic piece of film motion, full bleed, with the headline
 * anchored low on the left and the ask low on the right, the way the strongest
 * industrial sites stage it (Anduril, Machina, Hadrian). The specs sit in a
 * strip directly under it instead of competing inside it.
 */
export function HomeHero() {
  return (
    <>
      <section data-bg="#020e1d" className="on-ink relative isolate flex min-h-[620px] flex-col justify-end overflow-hidden bg-ink text-ink-foreground lg:h-[calc(100dvh-72px)] lg:max-h-[1000px]">
        <HeroVideo src="/media/hero-film.mp4" poster="/media/hero-film-poster.jpg" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0.35)_0%,rgba(2,14,29,0)_35%,rgba(2,14,29,0.55)_70%,rgba(2,14,29,0.92)_100%)]" />

        <div className="shell relative grid gap-10 pb-14 pt-40 md:pb-20 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="label flex items-center gap-3 text-ink-foreground/80">
                <BrandBars className="text-film" />
                <span className="sm:hidden">Branford, CT, since 1998</span>
                <span className="hidden sm:inline">Made to order in Branford, Connecticut, since 1998</span>
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 data-fx="lines" className="display mt-7 text-[length:var(--fs-display)] leading-[0.95] text-white">
                <span className="block overflow-hidden pb-[0.04em]">
                  <span data-line className="block">TPU film made</span>
                </span>
                <span className="block overflow-hidden pb-[0.04em]">
                  <span data-line className="block">to order for</span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-line className="block">
                    <RotatingWord words={markets} />
                  </span>
                </span>
              </h1>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-4 lg:pb-3">
            <p className="max-w-[32ch] text-[length:var(--fs-lead)] leading-[1.45] text-ink-foreground/85">
              The real question is which supplier will make your film, in your quantity, and still pick up the phone. We will.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ActionLink href={primaryCta.href} tone="light" size="lg">
                {primaryCta.label}
              </ActionLink>
              <TextLink href={pages.checklist.href} className="text-white">
                Spec checklist
              </TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The spec strip: the numbers a buyer screens on, right under the hero */}
      <section data-bg="#020e1d" className="on-ink border-t border-ink-line bg-ink text-ink-foreground">
        <div className="shell grid items-center gap-10 py-10 md:py-12 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <SpecReadout
              items={[
                { label: "Thickness", value: "1 to 40 mil", note: "25 µm to 1 mm" },
                { label: "Width", value: "Up to 100 in", note: "Blown film" },
                { label: "Hardness", value: "70 to 95 A", note: "Shore A scale" },
                { label: "Production run", value: "From 1,500 lb", note: "Samples in 2 days" },
              ]}
            />
            <ResistanceMarks withGrade className="mt-8 text-ink-foreground/75" />
          </div>
          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <Seal className="w-28 text-ink-foreground/80" />
          </div>
        </div>
      </section>
    </>
  );
}
