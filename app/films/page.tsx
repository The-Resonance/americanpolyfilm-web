import type { Metadata } from "next";
import { Confirm } from "@/components/wireframe/confirm";
import { crumbs, pages, primaryCta } from "@/lib/site";
import { Section, SectionHeading } from "@/components/blocks/section";
import { DataTable } from "@/components/blocks/data-table";
import { TabTable } from "@/components/blocks/tab-table";
import { SpecGrid } from "@/components/blocks/spec-grid";
import { LoopVideo } from "@/components/blocks/loop-video";
import { DurometerScene } from "@/components/illustrations/durometer-scene";
import { RollScene } from "@/components/illustrations/roll-scene";
import { SpecReadout } from "@/components/elements/spec-readout";
import { MilConverter } from "@/components/blocks/mil-converter";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { PageIntro } from "@/components/blocks/page-intro";
import Image from "next/image";

export const metadata: Metadata = { title: "Films we make to order", description: pages.films.question };

const families: [string, string, string][] = [
  ["Polyester TPU", "Tough and\u00a0economical", "High volume single use medical, industrial, inflatables that hold helium"],
  ["Polyether TPU", "Softer, stretchier, holds up to moisture", "Skin contact products, textiles, products that get wet"],
  ["Aliphatic TPU", "Stays clear and never\u00a0yellows", "Outdoor use and clear applications"],
];

export default function FilmsPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.films.question}
        title="Film made to your thickness, width, hardness and color."
        lede="You tell us what the film needs to do. We'll match a film and send samples, usually within two days."
      >
        <ActionLink href={primaryCta.href} size="lg">
          {primaryCta.label}
        </ActionLink>
        <TextLink href={pages.checklist.href}>Download the spec checklist</TextLink>
      </PageIntro>

      <div className="shell">
        <LoopVideo src="/media/bubble-rise.mp4" poster="/media/bubble-rise-poster.jpg" label="Film rising through the blown film tower" className="aspect-[16/9] w-full md:aspect-[21/9]" />
      </div>

      <Section>
        <SectionHeading title="Three film families." intro={<>Need a crash course? Head over to our <TextLink href={pages.glossary.href}>glossary</TextLink>.</>} />
        <TabTable
          className="mt-10 md:hidden"
          label="Film family"
          rows={families.map(([tab, plain, uses]) => ({ tab, items: [{ k: "The plain English version", v: plain }, { k: "Often used for", v: uses }] }))}
        />
        <div className="hidden md:block">
          <DataTable className="mt-12" caption="TPU film families" head={["Film", "The plain English version", "Often used for"]} rows={families} />
        </div>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" title="What we can make." />
          <SpecGrid
            className="lg:col-span-8"
            items={[
              { glyph: "dial", term: "Hardness", detail: <>Shore A scale only (for example, 87A). No Shore D.<Confirm q={2} /></> },
              { glyph: "gauge", term: "Thickness", detail: <>1 to 40 mil, or 25 microns to 1 mm.<Confirm q={2} /></> },
              { glyph: "width", term: "Width", detail: "Blown film up to about 100 inches, depending on thickness. Flat die film up to 36 inches." },
              { glyph: "gloss", term: "Finish", detail: "Blown film is glossy. Flat die film is matte." },
              { glyph: "additives", term: "Additives", detail: "Flame retardant, antimicrobial, UV, color and color matching." },
              { glyph: "rolls", term: "Standard run", detail: <>About 1,500 to 2,000 lb for a standard production run.<Confirm q={1} /></> },
            ]}
          />
        </div>
      </Section>

      <Section>
        <SectionHeading size="lg" title="Blown film or flat die?" intro="Choose the right film for your needs." />
        <div className="mt-14 grid gap-px bg-border lg:grid-cols-2">
          <Reveal className="bg-background lg:pr-12">
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <Image src="/media/tower.webp" alt="The blown film bubble rising from the air ring" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <h3 className="display mt-8 text-[length:var(--step-3)]">Blown film</h3>
            <p className="mt-4 text-[1.0625rem] leading-[1.65] text-muted-foreground">
              Blown film is pushed up into a tall tube, which lets it run wide and gives it a slight sheen. Up to about 100&nbsp;inches.
            </p>
            <TextLink href="#sizes" className="mt-6">
              More on blown film
            </TextLink>
          </Reveal>
          <Reveal delay={0.06} className="bg-background pt-12 lg:pl-12 lg:pt-0">
            <LoopVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" label="Flat film running over a roller" className="aspect-[4/3]" />
            <h3 className="display mt-8 text-[length:var(--step-3)]">Flat die film</h3>
            <p className="mt-4 text-[1.0625rem] leading-[1.65] text-muted-foreground">
              Flat die film comes out of a flat opening. It&apos;s narrower and matte, up to 36 inches, and it can be made without processing aids.
            </p>
            <TextLink href={pages.matte.href} className="mt-6">
              More on matte film
            </TextLink>
          </Reveal>
        </div>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-4"
            title="Hardness, in plain terms."
            intro="Durometer measures how hard or soft a material is. We work on the Shore A scale. If your spec says Shore D, we're not the supplier you're looking for."
          />
          <div className="lg:col-span-7 lg:col-start-6">
            <DurometerScene />
            <dl className="mt-10 grid gap-5 text-[0.9375rem] leading-[1.55] text-muted-foreground">
              <div className="grid grid-cols-[3rem_1fr] gap-3 border-t border-border pt-5">
                <dt className="num font-mono text-primary">70</dt>
                <dd>Softer. The lower end feels soft against skin.</dd>
              </div>
              <div className="grid grid-cols-[3rem_1fr] gap-3 border-t border-border pt-5">
                <dt className="num font-mono text-primary">95</dt>
                <dd>Tougher, with more puncture, abrasion and chemical resistance.</dd>
              </div>
              <div className="grid grid-cols-[3rem_1fr] gap-3 border-t border-border pt-5">
                <dt className="num font-mono text-foreground">D</dt>
                <dd>Past 95 the scale switches to Shore D. We don&apos;t make Shore D film.</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <Section id="sizes">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading className="lg:col-span-4" title="Sizes we run." intro="Blown film runs up to about 100 inches wide on our lines. If you need it narrower than 6 inches, we have a trusted partner who cuts it down for you." />
          <RollScene className="lg:col-span-7 lg:col-start-6" />
        </div>
        <SpecReadout
          tone="paper"
          className="mt-12 border-t border-border pt-10"
          items={[
            { label: "Thickness", value: "1 to 40 mil", note: "25 µm to 1 mm" },
            { label: "Blown film width", value: "Up to 100 in" },
            { label: "Flat die width", value: "Up to 36 in", note: "Matte finish" },
            { label: "Slit by a partner", value: "Under 6 in" },
          ]}
        />
      </Section>

      <Section className="pt-0 md:pt-0">
        {/* John: "What we don't do" is cut; UV protection stays as its own row. */}
        <Reveal className="grid gap-6 border-t border-border pt-10 lg:grid-cols-12 lg:gap-12">
          <h2 className="display text-[length:var(--step-3)] lg:col-span-4">UV protection two ways</h2>
          <p className="max-w-[58ch] text-[1.0625rem] leading-[1.65] text-muted-foreground lg:col-span-8">
            You can add a UV additive to almost any film. Or you can choose aliphatic film, which is UV stable and needs no additive.
          </p>
        </Reveal>
      </Section>

      <Section tone="card" tight>
        <div className="mx-auto max-w-3xl">
          <MilConverter />
        </div>
      </Section>

      <CtaBand title="Tell us what you need film to do." body="We'll match a film and send samples, usually within two days." action={primaryCta.label} secondary={{ label: "Download the spec checklist", href: pages.checklist.href }} />
      <Related keys={["matte", "processing", "checklist"]} />
    </>
  );
}
