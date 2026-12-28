import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { SpecGrid } from "@/components/blocks/spec-grid";
import { Section, SectionHeading } from "@/components/blocks/section";
import { BarList } from "@/components/blocks/bar-list";
import { Steps } from "@/components/blocks/steps";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { ActionLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Medical TPU film", description: pages.medical.question };

export default function MedicalPage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs("industries")}
        question={pages.medical.question}
        title="Medical TPU film, made in the U.S. to your spec."
        lede="Medical products require the greatest level of care. Our TPU film is made to order for exactly what you need, so the doctors who use it and the patients who need it always get the best."
        media={{ src: "/media/bubble-frost.webp", alt: "Clear TPU film rising through the frost line of the blown film tower", priority: true }}
      >
        <ActionLink href={pages.spec.href} size="lg">
          Request medical samples
        </ActionLink>
      </PageIntro>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" title="Where our film is used." />
          <div className="lg:col-span-8">
            <BarList
              items={[
                "Surgical drapes and sterile equipment covers, including covers for robotic surgical systems",
                "Advanced wound care, including dressings that use gentle suction",
                "External catheters",
                "Products that sit against skin",
                "Medical packaging, made on our flat die line without processing aids",
              ]}
            />
            {/* Paul, Dec 23: there are dozens of other medical applications. */}
            <p className="mt-8 text-[1.0625rem] leading-[1.6] text-muted-foreground">These are a few of the dozens of medical applications our film is used in.</p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading title="Picking a film." intro="Here's the short version." />
            <Reveal delay={0.1}>
              <p className="mt-10 border-l-2 border-brand pl-5 text-[1.0625rem] leading-[1.6]">
                Still not sure? Don&apos;t guess. We&apos;ll send more than one so you can test them side by side.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <SpecGrid
              items={[
                { glyph: "rolls", term: "Polyester TPU", detail: "High tear and puncture resistance, and the economical choice for high volume products used once." },
                { glyph: "moisture", term: "Polyether TPU", detail: "Softer and stretchier, and it holds up to moisture over time." },
                { glyph: "dial", term: "Hardness", detail: "70 Shore A to 95 Shore A." },
                { glyph: "additives", term: "Antimicrobial additive", detail: "Available, blended into the resin before extrusion." },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading title="Your medical project, start to finish." intro="Biocompatibility testing takes as long as it takes. We'll be ready when you are." />
        <Steps
          className="mt-14"
          steps={[
            { title: "Your R&D team tells us what the film needs to do." },
            { title: "Samples ship within days, so prototyping can start right away." },
            { title: "You run your own testing." },
            { title: "When the project moves to your contract manufacturer, they order our film by part number." },
          ]}
        />
      </Section>

      <CtaBand title="Start with samples." body="Tell us about the product and how you need it to perform. We'll pick candidate films and ship them within days." action="Request medical samples" />
      <Related keys={["compare", "quality", "films"]} />
    </>
  );
}
