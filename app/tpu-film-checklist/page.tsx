import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { ChecklistTool } from "@/components/blocks/checklist-tool";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "The TPU film checklist", description: pages.checklist.question };

const items = [
  { k: "Application", body: "What the film goes into and where it lives. Say what it touches, such as skin, fuel or water, and whether it sits indoors or out in sunlight and cold. This line does more to pick the grade than any other." },
  { k: "Chemistry", body: "Polyether suits skin contact and humid environments. Polyester brings tensile strength and puncture resistance but breaks down over time in high humidity. Aliphatic is the UV stable, optically clear grade. If you're unsure, leave it blank and describe the application." },
  { k: "Thickness", body: "A gauge in mil or microns, with a tolerance if you have one. We run 1 to 40 mil, or 25 µm to 1 mm." },
  { k: "Width", body: "The finished width, and the core your equipment takes. Blown film runs up to about 100 inches, flat die up to 36. Narrower widths are slit by a partner." },
  { k: "Hardness", body: "A Shore A value or a range. Our film runs from 70 to 95 Shore A. Harder film is tougher; lower durometer film feels soft against skin. Shore D is outside what we make." },
  { k: "Finish", body: "Gloss, matte, frosted or translucent, and how clear it has to be. Matte film comes from flat die extrusion and capacity is still growing, so flag it early." },
  { k: "Color or additives", body: "A Pantone reference or a physical color sample. Then name any additive, for example antimicrobial, flame retardant, static dissipative or UV stabilized." },
  { k: "Volume", body: "Two numbers: the first order and the yearly volume. A standard run is about 1,500 to 2,000 lb. If you only want a sample for now, say so." },
  { k: "Timing", body: "The date you need film on your dock, and whether that date can move. Every quote carries a ship date, so you can check it against your build." },
  { k: "Documents", body: "Which documents your quality team needs before it signs off. We provide a TDS, an SDS and compliance letters. We hold ISO 9001:2015 and aren't ISO 13485 certified." },
];

export default function ChecklistPage() {
  return (
    <>
      <PageIntro
        variant="blue"
        crumbs={crumbs("films")}
        question={pages.checklist.question}
        title="The TPU film checklist."
        lede="Ten lines. You won't know all of them on a new project. Mark the rest as not yet, so nobody mistakes a guess for a requirement."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label text-muted-foreground">Before the PO</p>
            <p className="mt-4 leading-[1.65] text-muted-foreground">
              Your PO names color, width, gauge, film and core type, and those lines are what the film is held to. Fill in the blanks before you order.
            </p>
          </Reveal>
          <div className="lg:col-span-9">
            <ChecklistTool items={items} />
          </div>
        </div>
      </Section>
      <CtaBand tone="blue" title="Send what you have so far." body="Blanks are fine on a first request. A drawing helps if you have one." action="Send your spec" />
      <Related keys={["films", "quality", "processing"]} />
    </>
  );
}
