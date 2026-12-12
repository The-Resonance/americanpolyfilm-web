import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { Timeline } from "@/components/blocks/steps";
import { RunLength } from "@/components/blocks/run-length";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Size your first order", description: pages.sizeFirst.question };

export default function SizeFirstPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.sizeFirst.question}
        title="Start with a sample. Then size the run from one build."
        lede="Size the run from what one build uses, plus the scrap you've measured in your own process. Then compare the standard run with a year of use, not just the pilot."
      />

      <Section className="pt-0 md:pt-0">
        <SectionHeading title="Sizing a first run." />
        <div className="mt-10">
          <Timeline
            steps={[
              { title: "Test a sample first", body: "In stock film ships within two business days, before you commit or place a PO. About two square yards." },
              { title: "Work out what one build uses", body: "Start from the part: film area per unit, times units per build, at the gauge and width you'll order." },
              { title: "Measure your scrap", body: "Die cutting and welding both lose some film to setup and trim. Measure the loss on your sample runs. A measured number beats a guessed percentage." },
              { title: "Plan the pilot", body: "Decide how many builds the pilot needs, and add film for the tests you'll repeat once the first parts come off." },
              { title: "Convert to the minimum", body: "A standard run is about 1,500 to 2,000 lb, and your build is measured in area. Use the estimate below, then ask for the minimum in yards." },
              { title: "Look at the year", body: "If the pilot needs less than a run, check how many builds one run covers across the year. Ask how long the film keeps in storage." },
              { title: "Put it on the form", body: "Give the first order quantity and a yearly estimate. Your quote states the minimum for your order." },
            ]}
          />
        </div>
      </Section>

      <Section tone="card">
        <RunLength />
      </Section>

      <Section>
        <Reveal className="grid gap-8 border-t border-foreground pt-10 lg:grid-cols-12">
          <h2 className="display text-[length:var(--step-4)] lg:col-span-5">When the numbers don&apos;t line up.</h2>
          <p className="text-[1.0625rem] leading-[1.7] text-muted-foreground lg:col-span-6 lg:col-start-7">
            If your pilot is well under the minimum and a year of use still won&apos;t reach it, say so on the form and send the spec with the quantity you need.
            We keep sample inventory, so early trials can run on samples while the program settles.
          </p>
        </Reveal>
      </Section>

      <CtaBand title="Send the first order and the yearly estimate." action="Send your spec" />
      <Related keys={["minimum", "pricing", "firstOrder"]} />
    </>
  );
}
