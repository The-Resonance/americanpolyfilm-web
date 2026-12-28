import type { Metadata } from "next";
import { Confirm } from "@/components/wireframe/confirm";
import { crumbs, pages, primaryCta } from "@/lib/site";
import { Section, SectionHeading } from "@/components/blocks/section";
import { DataTable } from "@/components/blocks/data-table";
import { TabTable } from "@/components/blocks/tab-table";
import { SpecGrid } from "@/components/blocks/spec-grid";
import { LoopVideo } from "@/components/blocks/loop-video";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { PageIntro } from "@/components/blocks/page-intro";
import Image from "next/image";
import { VideoFeature } from "@/components/blocks/video-feature";

export const metadata: Metadata = { title: "Films we make to order", description: pages.films.question };

const families: [string, string, string][] = [
  ["Polyester TPU", "Tough and\u00a0economical", "High volume single use medical, industrial, inflatables that hold helium, heat activated adhesive applications"],
  ["Polyether TPU", "Softer, stretchier, holds up to moisture", "Medical applications, skin contact products, textiles, products that get wet"],
  ["Aliphatic TPU", "Stays clear and never\u00a0yellows", "Outdoor use, clear applications and glass lamination"],
];

export default function FilmsPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.films.question}
        title="Film made to your thickness, width, hardness and color."
        lede="Tell us what the film needs to do. We'll send samples, usually within two days."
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
              { glyph: "dial", term: "Hardness", detail: <>70 Shore A to 95 Shore A.<Confirm q={2} /></> },
              { glyph: "gauge", term: "Thickness", detail: <>1 to 40 mil, or 25 microns to 1 mm.<Confirm q={2} /></> },
              { glyph: "width", term: "Width", detail: "Blown film up to about 100 inches, depending on thickness. Flat die film up to 30 inches." },
              { glyph: "gloss", term: "Finish", detail: "Blown film is glossy. Flat die film is matte." },
              { glyph: "additives", term: "Additives", detail: "Flame retardant, antimicrobial, antistatic, UV, color and color matching." },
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
              Flat die film comes out of a flat opening. It&apos;s narrower and matte, up to 30 inches, and it can be made without processing aids.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              title="Hardness, in plain terms."
              intro="Durometer measures how hard or soft a material is. We make film from 70 Shore A to 95 Shore A."
            />
            {/* The 70 and 95 notes sit with the intro. */}
            <dl className="mt-10 grid gap-5 text-[0.9375rem] leading-[1.55] text-muted-foreground">
              <div className="grid grid-cols-[3rem_1fr] gap-3 border-t border-border pt-5">
                <dt className="num font-mono text-primary">70</dt>
                <dd>Softer. The lower end feels soft against skin.</dd>
              </div>
              <div className="grid grid-cols-[3rem_1fr] gap-3 border-t border-border pt-5">
                <dt className="num font-mono text-primary">95</dt>
                <dd>Tougher, with more puncture, abrasion and chemical resistance.</dd>
              </div>
            </dl>
          </div>
          <div data-wf-graphic="Illustration: durometer" role="img" aria-label="Illustration placeholder: durometer" className="aspect-[16/10] w-full bg-muted lg:col-span-7 lg:col-start-6" />
        </div>
      </Section>

      <Section id="sizes">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" title="Sizes we run." intro="Blown film runs up to about 100 inches wide on our lines. Cast film runs up to 30 inches. If you need it narrower than 6 inches, we have a trusted partner who slits it down for you." />
          <div data-wf-graphic="Illustration: roll of film, width and gauge" role="img" aria-label="Illustration placeholder: roll of film, width and gauge" className="aspect-[16/10] w-full bg-muted lg:col-span-7 lg:col-start-6" />
        </div>
      </Section>

      <Section tone="card">
        {/* John: "What we don't do" is cut; UV protection stays, as the third card after hardness and sizes. Illustrations are placeholders for now. */}
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-4"
            title="UV protection"
            intro="You can choose aliphatic film, which is UV stable, or you can add a UV additive to almost any film which will extend the life and UV stability."
          />
          <div data-wf-graphic="Illustration: UV additive and aliphatic film" role="img" aria-label="Illustration placeholder: UV additive and aliphatic film" className="aspect-[16/10] w-full bg-muted lg:col-span-7 lg:col-start-6" />
        </div>
      </Section>

      {/* From the January shoot plan (John, Dec 16) */}
      <VideoFeature title="Why we added flat die film." line="A second way to make film opens new uses, run by people who know it." video="Video: John Ehmann on why we added flat die film (60 to 90 s)" />
      <CtaBand title="Tell us what you need film to do." body="We'll make a recommendation and send samples, usually within two days." action={primaryCta.label} secondary={{ label: "Download the spec checklist", href: pages.checklist.href }} />
      <Related keys={["processing", "checklist", "howToOrder"]} />
    </>
  );
}
