import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { Section, SectionHeading } from "@/components/blocks/section";
import { RunLength } from "@/components/blocks/run-length";
import { Steps } from "@/components/blocks/steps";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { PageIntro } from "@/components/blocks/page-intro";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Minimum order for blown TPU film", description: pages.minimum.question };

export default function MinimumPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.minimum.question}
        title={
          <>
            About <span className="whitespace-nowrap text-primary">1,500 to 2,000 lb</span> for a standard run.
          </>
        }
        lede="Every order is extruded to order for your program, and each run has setup costs whatever its size, so the minimum keeps a run worth making. If you need less, start with a sample and ask."
      />

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-5" title="Why there's a minimum." />
          <Reveal className="space-y-5 text-[1.0625rem] leading-[1.7] text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>We make TPU film to order, so every order is its own production run.</p>
            <p>
              Starting a blown film run takes time and resin before the bubble is stable and the film is on gauge and width. That setup costs about the same for a
              short run as for a long one, so below a certain size a run doesn&apos;t pay for itself.
            </p>
            <p className="text-foreground">Your quote states the minimum for your gauge, width and grade, so you know where you stand before you commit.</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading title="What the minimum means at your gauge." intro="A minimum set by weight covers very different amounts of film depending on gauge. At a thin gauge it goes a lot further than at a thick one." />
        <div className="mt-12">
          <RunLength />
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading title="If you need less than the minimum." />
        <Steps
          className="mt-14"
          steps={[
            { title: "Start with a sample", body: "In stock film ships within two business days, before you commit or place a PO. About two square yards. Ask what's on hand near your spec." },
            { title: "Size the run for the year", body: "If you'll use more film over the year, one run may cover several builds. Ask how long the film keeps in storage before you plan on that." },
            { title: "Send the quantity you need", body: "Put your real first order on the form, even under the minimum, and tell us what it's for. A pilot and a slow ramp call for different plans." },
          ]}
        />
      </Section>

      <CtaBand title="Put your real quantity on the form." action="Send your spec" secondary={{ label: "Size your first order", href: pages.sizeFirst.href }} />
      <Related keys={["sizeFirst", "pricing", "leadTime"]} />
    </>
  );
}
