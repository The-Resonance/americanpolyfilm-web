import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { Timeline } from "@/components/blocks/steps";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";

export const metadata: Metadata = { title: "Your first order", description: pages.firstOrder.question };

export default function FirstOrderPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.firstOrder.question}
        title="Your first order, from yes to delivery."
        lede="You send a PO, which fixes the spec. We extrude your film to order, and it ships on the date your quote states. It arrives on that date plus your carrier's transit time."
        media={{ src: "/media/warehouse.webp", alt: "Finished rolls staged for shipping in the Branford warehouse", priority: true }}
      />

      <Section>
        <SectionHeading title="From quote to delivery." />
        <div className="mt-10">
          <Timeline
            steps={[
              { title: "The quote", body: "It states the minimum, the price and the ship date. Check each one against your build plan before you go further." },
              { title: "The sample", body: "If you haven't tested one yet, ask. In stock film ships within two business days, before you place a PO." },
              { title: "The purchase order", body: "The PO fixes the spec: color, width, gauge, film and core type. Because the film is made to order, it can't be returned unless it misses that spec, so check the PO line by line." },
              { title: "Extrusion", body: "Your film is extruded to order for your program, and the same team stays on it through production. If the ship date moves, we tell you early." },
              { title: "Documents", body: "A TDS, an SDS and compliance letters are available for every grade. If your receiving inspection needs anything else, ask before the run." },
              { title: "Shipping and arrival", body: "Film ships on skids, in boxes or in crates, freight collect or prepaid and added to your invoice. You take title when your carrier signs for it at our dock, so note any damage on the bill of lading." },
            ]}
          />
        </div>
      </Section>

      <CtaBand action={null} title="We issue an RMA, then rework it, credit your account or refund you in full." body="We cover the rework, freight and handling." />

      <CtaBand title="Start with the quote." />
      <Related keys={["leadTime", "spec", "quality"]} />
    </>
  );
}
