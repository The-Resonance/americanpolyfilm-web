import Image from "next/image";
import { pages, primaryCta } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { ResistanceMarks, SpecReadout } from "@/components/elements/spec-readout";
import { Seal } from "@/components/elements/seal";

const markets = ["medical devices.", "industrial parts.", "textile laminates.", "outdoor gear.", "inflatables.", "defense programs."];

/**
 * Home hero, composed from the Figma homepage (Final Design Study, Concept 02):
 * the film render full bleed, the headline in Telegraf, a real plant photo with
 * the two asks under it, and the spec block in Plex Mono along the bottom.
 */
export function HomeHero() {
  return (
    <section className="on-ink relative overflow-hidden bg-ink text-ink-foreground">
      <Image src="/media/film-light.webp" alt="" fill priority sizes="100vw" className="object-cover object-[70%_40%]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(100deg,rgba(2,14,29,0.92)_0%,rgba(2,14,29,0.7)_38%,rgba(2,14,29,0.05)_75%)]" />

      <div className="shell relative grid gap-12 pb-0 pt-16 md:pt-24 lg:grid-cols-12 lg:gap-8 lg:pt-28">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="label flex items-center gap-3 text-ink-foreground/80">
              <span aria-hidden className="inline-block h-px w-6 bg-film" />
              Blown TPU film, made to order in Branford, CT
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="display mt-8 text-[length:var(--fs-h1)] leading-[0.98] text-white">
              TPU film made
              <br />
              to order for
              <br />
              <RotatingWord words={markets} />
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[30ch] text-[length:var(--fs-lead)] leading-[1.45] text-ink-foreground/85">
              A film supplier shouldn&apos;t be the reason a build date slips.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <ActionLink href={primaryCta.href} tone="light" size="lg">
                {primaryCta.label}
              </ActionLink>
              <TextLink href={pages.checklist.href} className="text-white">
                Get the spec checklist
              </TextLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="hidden lg:col-span-4 lg:col-start-9 lg:block lg:self-end">
          <figure className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink">
              <Image src="/media/tower.webp" alt="Clear TPU film rising off the die in the blown film tower in Branford" fill sizes="30vw" className="object-cover object-[40%_50%]" />
            </div>
            <figcaption className="label mt-3 text-ink-foreground/70">The blown film tower, Branford</figcaption>
          </figure>
        </Reveal>
      </div>

      {/* The spec block, sitting on the bottom edge of the hero */}
      <div className="shell relative mt-16 md:mt-24">
        <Reveal delay={0.2} className="grid items-end gap-8 lg:grid-cols-12">
          <div className="hidden lg:col-span-2 lg:block">
            <Seal className="w-32 text-white/90" />
          </div>
          <div className="bg-ink/90 px-6 py-8 sm:px-10 lg:col-span-10 lg:py-10">
            <div className="flex flex-col gap-8">
              <SpecReadout
                items={[
                  { label: "Thickness", value: "1 to 40 mil", note: "25 µm to 1 mm" },
                  { label: "Width", value: "Up to 100 in", note: "Blown film" },
                  { label: "Hardness", value: "70 to 95 A", note: "Shore A scale" },
                  { label: "Production run", value: "From 1,500 lb" },
                ]}
              />
              <ResistanceMarks withGrade className="border-t border-ink-foreground/15 pt-6 text-ink-foreground/85" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
