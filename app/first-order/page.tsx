import type { Metadata } from "next";
import { crumbs, pages, primaryCta } from "@/lib/site";
import { ActionLink } from "@/components/site/action-link";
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
        lede="Your purchase order locks in the spec. We extrude your film to order, and it ships on the date your quote states. It arrives on that date plus your carrier's transit time."
        media={{ src: "/media/warehouse.webp", alt: "Finished rolls staged for shipping in the Branford warehouse", priority: true }}
      >
        <ActionLink href={primaryCta.href} size="lg">{primaryCta.label}</ActionLink>
      </PageIntro>

      <Section>
        <SectionHeading title="From quote to delivery." />
        <div className="mt-10">
          <Timeline
            steps={[
              { title: "The quote", body: "It states the minimum, the price and the ship date. Check each one against your plan before you go further." },
              { title: "The sample", body: "If you haven't tested one yet, ask. In-stock film ships within two business days, before you place an order." },
              { title: "The purchase order", body: "A purchase order (PO) is the document your company sends to buy the film. It locks in the spec: color, width, thickness, grade and core type. Because the film is made for you, it can't be returned unless it misses that spec, so check the PO line by line." },
              { title: "Extrusion", body: "We extrude your film to order, and the same team stays with it from start to finish. If the ship date moves, we tell you early." },
              { title: "Documents", body: "A TDS, an SDS and compliance letters are available for every grade. If your receiving inspection needs anything else, ask before the run." },
              { title: "Shipping and arrival", body: "Film ships on skids, in boxes or in crates. Freight is collect and added to your invoice. The film becomes yours when your carrier signs for it at our dock, so note any damage on the bill of lading." },
            ]}
          />
        </div>
      </Section>

      <CtaBand action={null} title="If your film misses the spec." body="We issue a return authorization (RMA), then rework the film, credit your account or refund you in full. We cover the rework, freight and handling." />

      <CtaBand title="It starts with a quote." />
      <Related keys={["leadTime", "spec", "quality"]} />
    </>
  );
}
