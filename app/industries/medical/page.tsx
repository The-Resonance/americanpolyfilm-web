import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { BarList } from "@/components/blocks/bar-list";
import { FactRows } from "@/components/blocks/fact-rows";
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
        lede="Most of what we make goes into products that are used once and thrown away. You can't reuse a bandage. We know the specs, the testing timelines and how long these projects really take."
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
                "Vacuum formed medical packaging, made on our flat die line without processing aids",
              ]}
            />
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
            <FactRows
              rows={[
                { term: "Polyester TPU", detail: "The economical choice for high volume products used once." },
                { term: "Polyether TPU", detail: "Softer and stretchier, and it holds up to moisture over time." },
                { term: "Aliphatic TPU", detail: "Stays clear and won't yellow." },
                { term: "Antimicrobial additive", detail: "Available, mixed in when the film is made." },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <SectionHeading muted="text-ink-muted" title="How medical projects usually go." intro="Biocompatibility testing takes as long as it takes. We'll be ready when you are." />
        <Steps
          tone="ink"
          className="mt-14"
          steps={[
            { title: "Your R&D team tells us what the film needs to do", body: "Application, what it touches, how it's processed. A drawing helps but isn't needed." },
            { title: "Samples ship within days", body: "In stock film ships within two business days, so prototyping can start right away." },
            { title: "You run your own testing", body: "Biocompatibility can take months. That's fine. We don't chase, and we're ready when it finishes." },
            { title: "Your contract manufacturer orders by part number", body: "When the project moves to production, they order our film by part number." },
          ]}
        />
      </Section>

      <CtaBand tone="blue" title="Start with samples." body="Tell us the product and what the film touches. We'll pick candidate films and ship them within days." action="Request medical samples" />
      <Related keys={["argotec", "quality", "matte"]} />
    </>
  );
}
