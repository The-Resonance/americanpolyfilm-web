import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { DataTable } from "@/components/blocks/data-table";
import { ProcessPicker } from "@/components/blocks/process-picker";
import { FactRows } from "@/components/blocks/fact-rows";
import { Steps } from "@/components/blocks/steps";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Processing and fabricating TPU film", description: pages.processing.question };

// The same table as data for the phone picker; null reads "Ask us".
const processRows = [
  { process: "RF and ultrasonic welding", grades: [{ grade: "Polyether", note: "Welds easily" }, { grade: "Polyester", note: "RF and ultrasonic weldable" }, { grade: "Aliphatic", note: null }] },
  { process: "Heat activated bonding", grades: [{ grade: "Polyether", note: null }, { grade: "Polyester", note: "Acts as an adhesive when heated" }, { grade: "Aliphatic", note: null }] },
  { process: "Lamination", grades: [{ grade: "Polyether", note: "Rated excellent. Often the adhesive or barrier layer in a multilayer build" }, { grade: "Polyester", note: "Rated excellent. Laminated to fabric, it makes the fabric weldable" }, { grade: "Aliphatic", note: "Formulated for lamination and adhesion" }] },
  { process: "Bonding to other materials", grades: [{ grade: "Polyether", note: "Can be formulated for solvent based adhesives and PVC" }, { grade: "Polyester", note: null }, { grade: "Aliphatic", note: "Compatible with polyether, polyester, PVC and other substrates" }] },
];

const ask = <span className="font-mono text-[0.875rem] text-muted-foreground">Ask us</span>;

export default function ProcessingPage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs("films")}
        question={pages.processing.question}
        title="Pick the grade for the process first."
        lede="Polyester is RF and ultrasonic weldable and acts as an adhesive when heated. Polyether welds easily and is easy to laminate. Then test a sample on your own equipment."
        media={{ src: "/media/roller-blue.webp", alt: "TPU film running over a blue roller", priority: true }}
      />

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-5" title="What we do, and what we arrange." />
          <Reveal className="space-y-5 text-[1.0625rem] leading-[1.7] text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p className="text-foreground">We extrude film to order. For the steps after extrusion, such as welding, die cutting and laminating, we can help you find a partner.</p>
            <p>Carrier sheets and liners aren&apos;t done in house. Narrow widths are slit by a partner, which adds time and cost.</p>
            <p>Name every step after extrusion when you send your spec, so the quote covers the whole route to a finished part.</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Which grade for which process." intro="Where a cell says Ask us, talk to us before you plan around it." />
        <div className="md:hidden">
          <ProcessPicker rows={processRows} />
        </div>
        <div className="hidden md:block">
          <DataTable
            className="mt-12"
            caption="Which TPU grade suits each process"
            head={["Process", "Polyether", "Polyester", "Aliphatic"]}
            rows={[
              ["RF and ultrasonic welding", "Welds easily", "RF and ultrasonic weldable", ask],
              ["Heat activated bonding", ask, "Acts as an adhesive when heated", ask],
              ["Lamination", "Rated excellent. Often the adhesive or barrier layer in a multilayer build", "Rated excellent. Laminated to fabric, it makes the fabric weldable", "Formulated for lamination and adhesion"],
              ["Bonding to other materials", "Can be formulated for solvent based adhesives and PVC", ask, "Compatible with polyether, polyester, PVC and other substrates"],
            ]}
          />
        </div>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" title="Process by process." />
          <FactRows
            className="lg:col-span-8"
            rows={[
              { term: "Heat sealing", detail: "Polyester acts as an adhesive when heated. Settings depend on your equipment, the gauge and the grade, so set them on a sample." },
              { term: "RF and ultrasonic welding", detail: "Polyester is RF and ultrasonic weldable, and polyether welds easily. The film can be welded into irregular shapes." },
              { term: "Lamination", detail: "Polyether is easy to laminate. Polyester laminated to fabric makes the fabric weldable. Aliphatic is compatible with polyether, polyester and PVC." },
              { term: "Die cutting", detail: "We can help you source precision die cutting. Send the part drawing with your spec so the gauge and the cut get planned together." },
              { term: "Vacuum forming and thermoforming", detail: "The film can be formed and keeps its flexibility and performance. Flat die film without processing aids suits medical packaging." },
              { term: "Adhesive coating and liners", detail: "We can help you source adhesive coating. Tell us how the film gets processed and we'll say whether you need a liner." },
              { term: "Other finishing", detail: "We can also help you source metalizing, custom fabricating, sheeted and packaged film, and clean room ready film." },
            ]}
          />
        </div>
      </Section>

      <Section tone="ink">
        <SectionHeading muted="text-ink-muted" title="Before you run production." intro="There is no substitute for real world testing." />
        <Steps
          tone="ink"
          className="mt-14"
          steps={[
            { title: "Get a sample", body: "In stock film ships within two business days. About two square yards." },
            { title: "Run it on your own equipment", body: "Seal, weld, laminate or cut it the way production will." },
            { title: "Tell us what you saw", body: "Send the settings you used and what failed or held. Our engineers work directly with you to fine tune the film." },
            { title: "Lock the spec", body: "Your PO covers color, width, gauge, film and core type, so get those right before you order." },
          ]}
        />
      </Section>

      <CtaBand title="Name every step after extrusion." body="So the quote covers the whole route to a finished part." />
      <Related keys={["films", "checklist", "spec"]} />
    </>
  );
}
