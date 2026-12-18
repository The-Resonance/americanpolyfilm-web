import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { Related } from "@/components/blocks/related";
import { CtaBand } from "@/components/blocks/cta-band";

export const metadata: Metadata = {
  title: "TPU film glossary",
  description: "Plain definitions of the terms in a TPU film spec: mil, gauge, Shore A, MVTR, polyether, polyester, aliphatic, blown film and more.",
};

const terms: { term: string; def: string }[] = [
  { term: "Additive", def: "An ingredient mixed into the film to give it a property, such as flame resistance, UV protection or an antimicrobial effect." },
  { term: "Aliphatic TPU", def: "A TPU grade that's UV stable and optically clear. It doesn't yellow or break down in sunlight." },
  { term: "Aromatic TPU", def: "The more common TPU chemistry. Tough and cost effective, but it can yellow in sunlight over time." },
  { term: "Blown film", def: "Film extruded up through a round die and inflated into a tall bubble, then cooled, flattened and wound. It's how we make film up to about 100 inches wide." },
  { term: "Core", def: "The tube a roll of film is wound on. Your equipment takes a certain core size, so it goes on your spec." },
  { term: "Durometer", def: "A measure of how hard or soft a material is. Our film is measured on the Shore A scale." },
  { term: "Extrusion", def: "Melting plastic pellets and pushing the melt through a shaped opening, called a die, to form a continuous product. It's how we make all our film." },
  { term: "Flat die film", def: "Film extruded through a straight slot instead of a round die. Ours runs up to 36 inches wide with a matte finish." },
  { term: "Frost line", def: "The point on a blown film bubble where the melted resin cools and turns from clear to hazy as it sets." },
  { term: "Gauge", def: "The thickness of a film. For TPU film it's usually given in mil or microns." },
  { term: "Hydrolysis", def: "Breakdown caused by water and humidity over time. Polyether TPU resists it." },
  { term: "Lamination", def: "Bonding film to another layer, usually fabric, to make one material." },
  { term: "Matte", def: "A low gloss surface that softens reflected light. Ours comes off the flat die line and goes into medical packaging, among other things." },
  { term: "Mil", def: "A thousandth of an inch, about 25.4 microns. We extrude film from 1 to 40 mil." },
  { term: "MVTR", def: "Moisture vapor transmission rate: how much water vapor passes through a film over time. High MVTR film breathes." },
  { term: "Nip", def: "The pair of rollers that flattens the blown film bubble before it's wound." },
  { term: "Pilot run", def: "A small first production run that proves a product and its process before full production." },
  { term: "Polyester TPU", def: "A TPU grade with high tear and puncture resistance that stands up to fuels and solvents. It acts as an adhesive when heated." },
  { term: "Polyether TPU", def: "A TPU grade that resists hydrolysis and stays flexible in the cold. It welds easily." },
  { term: "Processing aids", def: "Additives that help resin run smoothly through the extruder. Some medical uses, such as vacuum formed packaging, call for film made without them." },
  { term: "Purchase order (PO)", def: "The document a company sends to buy something. For film, it locks in the spec the order is held to." },
  { term: "Resin", def: "The raw plastic, usually in pellet form, that gets melted and extruded into film." },
  { term: "RF welding", def: "Joining film with radio frequency energy, which heats the film from inside. Common for bags, bladders and inflatables." },
  { term: "RMA", def: "Return merchandise authorization. The approval number for sending back film that missed its spec." },
  { term: "SDS", def: "Safety data sheet. It covers handling, storage and safety for a material." },
  { term: "Shore A", def: "The durometer scale for flexible materials. We make film on the Shore A scale." },
  { term: "Shore D", def: "The durometer scale for harder materials, past the top of Shore A. We don't make Shore D film." },
  { term: "Slitting", def: "Cutting a wide roll into narrower rolls. Widths under 6 inches are slit for us by a partner." },
  { term: "Spec", def: "Short for specification: the list of properties your film has to meet, such as grade, thickness, width and hardness." },
  { term: "TDS", def: "Technical data sheet. It lists a grade's measured properties, such as hardness, tensile strength and density." },
  { term: "Tensile strength", def: "How much pulling force a material takes before it breaks." },
  { term: "Thermoforming", def: "Heating film and shaping it over a mold. Vacuum forming is one kind." },
  { term: "TPU", def: "Thermoplastic polyurethane. A flexible, tough plastic that melts and sets again, so it can be extruded into film and welded." },
  { term: "Ultrasonic welding", def: "Joining film with high frequency vibration, which heats and fuses it where the layers meet." },
];

export default function GlossaryPage() {
  const letters = Array.from(new Set(terms.map((t) => t.term[0])));
  return (
    <>
      <PageIntro
        crumbs={crumbs("resources")}
        question={pages.glossary.question}
        title="Your TPU film glossary."
        lede="Plain definitions of the terms buyers, engineers and quality teams use to talk about film. New to all this? You're in the right place."
      />

      <Section>
        <nav aria-label="Glossary letters" className="sticky top-16 z-10 md:top-[108px] -mx-[var(--gutter)] mb-10 flex flex-wrap gap-1 bg-background/95 px-[var(--gutter)] py-3 lg:top-[80px]">
          {letters.map((l) => (
            <a key={l} href={`#letter-${l}`} className="num flex size-9 items-center justify-center font-mono text-[0.875rem] text-muted-foreground transition-colors hover:bg-accent hover:text-primary">
              {l}
            </a>
          ))}
        </nav>
        <dl className="grid gap-x-16 md:grid-cols-2">
          {terms.map((t, i) => {
            const first = i === 0 || terms[i - 1].term[0] !== t.term[0];
            return (
              <div key={t.term} id={first ? `letter-${t.term[0]}` : undefined} className="scroll-mt-40 border-t border-border py-7">
                <dt className="display text-[length:var(--fs-h3)]" id={t.term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}>
                  {t.term}
                </dt>
                <dd className="mt-3 max-w-[52ch] leading-[1.6] text-muted-foreground">{t.def}</dd>
              </div>
            );
          })}
        </dl>
      </Section>

      <CtaBand title="Still have a word you can't pin down?" body="Ask us. A person replies within one business day." />
      <Related keys={["checklist", "filmFinder", "faq"]} />
    </>
  );
}
