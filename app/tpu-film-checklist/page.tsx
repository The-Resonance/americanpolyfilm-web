import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { ChecklistTool } from "@/components/blocks/checklist-tool";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";
import { Note } from "@/components/blocks/note";

export const metadata: Metadata = { title: "The TPU film checklist", description: pages.checklist.question };

const items = [
  { k: "Application", body: "What the film needs to do and where it's used, such as against skin, around fuel or in water, and whether it sits indoors or out in sun and cold. This line does more to pick the grade than any other.", tip: "If you only fill in one line, make it this one." },
  { k: "Grade", body: "Polyether and polyester both suit skin contact, and polyether suits humid places. Polyester brings tensile strength and puncture resistance, but breaks down over time in high humidity. Aliphatic stays clear and doesn't yellow in sunlight.", tip: "Not sure? Leave it blank and describe the application." },
  { k: "Thickness", body: "A thickness in mil or microns. We run 1 to 40 mil, or 25 microns to 1 mm.", tip: "For scale, 1 mil is a thousandth of an inch." },
  { k: "Width", body: "The finished width, in inches or millimeters. Blown film runs up to about 100 inches (about 2,500 mm), flat die film up to 30 inches (about 760 mm). Widths under 6 inches are slit by a partner." },
  { k: "Core", body: "The core your equipment takes. We run on 3 inch cores, which we prefer, or 6 inch cores, in plastic or cardboard." },
  { k: "Hardness", body: "A Shore A value or a range, for example 87A. Harder film is tougher. Softer film feels gentle against skin. Our range is 70 to 95 Shore A.", tip: "Not sure? Describe how it should feel." },
  { k: "Finish", body: "Glossy, matte, frosted or translucent, and how clear it has to be. Matte film comes from our flat die line." },
  { k: "Color or additives", body: "A Pantone reference, a physical color sample, or one of the colors we run regularly. Color swatches are available. Then name any additives, for example antimicrobial, flame retardant, static dissipative or UV stabilized." },
  { k: "Volume", body: "Two numbers: your first order and your yearly volume. If you only want a sample or a sample roll for now, say so." },
  { k: "Timing", body: "The date you need film in hand, and whether that date can move. Every quote carries a lead time, so you can check it against your plan." },
  { k: "Documents", body: "Which documents your quality team needs before it signs off. We provide a TDS, an SDS and compliance letters. We hold ISO 9001:2015 and aren't ISO 13485 certified." },
  { k: "Packaging", body: "If the film is processed in a clean room, we can bag or double bag the rolls." },
];

export default function ChecklistPage() {
  return (
    <>
      <PageIntro
        variant="blue"
        crumbs={crumbs("films")}
        question={pages.checklist.question}
        title="The TPU film checklist."
        lede="Twelve lines. You won't know all of them on a new project. Mark the rest as not yet, so nobody mistakes a guess for a requirement."
      />
      <Section>
        <Note className="mb-14" title="What's a spec?">
          <p>A spec (short for specification) is the list of things your film has to be: what it&apos;s made of, how thick, how wide, how hard and so on. On an order, these are what the film is held to. You don&apos;t need every line to get started. Most new projects begin with the first one.</p>
        </Note>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label text-muted-foreground">Before you order</p>
            <p className="mt-4 leading-[1.65] text-muted-foreground">
              Your purchase order names the color, width, thickness, grade and core type, and those are what the film is held to. Fill in those blanks before you order.
            </p>
          </Reveal>
          <div className="lg:col-span-9">
            <ChecklistTool items={items} />
          </div>
        </div>
      </Section>
      <CtaBand title="Send what you have so far." body="Blanks are fine on a first request. A drawing helps if you have one." />
      <Related keys={["films", "quality", "processing"]} />
    </>
  );
}
