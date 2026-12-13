import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { MobilePicker as IndustryPicker } from "@/components/blocks/industry-mobile";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Industries we serve", description: pages.industries.question };

export default function IndustriesPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.industries.question}
        title="TPU film for products where other materials didn't work."
        lede="Almost nobody starts with TPU. Most people get here after something else failed: it didn't stretch, didn't seal or didn't hold up. If that sounds familiar, you're in good company."
      />
      <Section className="pt-0 md:pt-0">
        <IndustryPicker />
        <Reveal className="mt-16 grid gap-6 border-t border-border pt-10 md:grid-cols-12">
          <p className="label text-muted-foreground md:col-span-3">Where it goes</p>
          <p className="measure text-[length:var(--fs-lead)] leading-[1.55] md:col-span-9">
            Most of our film goes into single use medical products. The rest ends up in jackets, inflatables, industrial parts and university labs, plus a few
            places that surprised even us.
          </p>
        </Reveal>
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
