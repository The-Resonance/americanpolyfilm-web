import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { MobilePicker as IndustryPicker } from "@/components/blocks/industry-mobile";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";

export const metadata: Metadata = { title: "Industries we serve", description: pages.industries.question };

export default function IndustriesPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.industries.question}
        title="TPU film for products where other materials didn't work."
        lede="When your other options fail, TPU film can stretch, seal, and hold up to whatever your design needs."
      />
      <Section className="pt-0 md:pt-0">
        <IndustryPicker />
      </Section>
      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            size="lg"
            muted="text-ink-muted"
            title="Don't see your industry?"
            intro="Tell us three things: what the film does, what it touches and what it has to survive. That's usually enough to know within a few minutes whether we can help. If we can't, we'll tell you."
          />
          <ol className="lg:col-span-4 lg:col-start-9">
            {["What it does", "What it touches", "What it has to survive"].map((t, i) => (
              <li key={t} className="flex items-baseline gap-5 border-t border-ink-line py-4">
                <span className="num font-mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[length:var(--fs-lead)] font-medium">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <CtaBand title="Describe your application." body="Only your name and work email are required. A person replies within one business day." action="Describe your application" />
      <Related keys={["films", "checklist", "compare"]} />
    </>
  );
}
