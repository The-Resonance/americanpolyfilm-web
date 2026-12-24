import type { Metadata } from "next";
import { crumbs, pages, primaryCta } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { FactRows } from "@/components/blocks/fact-rows";
import { Timeline } from "@/components/blocks/steps";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

/*
 * One ordering page (John and Lizzie, Dec 23): pricing, minimums, lead time and
 * your first order used to be five pages that repeated each other. Everything
 * here is the copy those pages already had, with the client's corrections:
 * the sample comes before the quote, "lead time" instead of "ship date", flat
 * die up to 30 inches, and no promise to ship on an exact date.
 */

export const metadata: Metadata = { title: "How to order", description: pages.howToOrder.question };

const drivers: { k: string; v: React.ReactNode }[] = [
  { k: "Grade", v: <>We run polyether, polyester and aliphatic TPU, and their resins aren&apos;t priced the same. The grade your product needs sets the starting point. <TextLink href={pages.filmFinder.href}>Not sure which grade? Try the film finder.</TextLink></> },
  { k: "Thickness", v: "Thicker film puts more resin into every square yard. We extrude from 1 to 40 mil. (A mil is a thousandth of an inch, about 25 microns.)" },
  { k: "Width", v: "Blown film can run up to 100 inches wide, but 54 to 60 inches is more standard. Flat die film runs up to 30 inches. Widths under 6 inches are slit by a partner, which adds time and cost." },
  { k: "Run size", v: "Every run uses setup time and resin before the film is in spec. A larger run spreads out that setup cost." },
  { k: "Additives", v: "Antistatic, flame resistance, UV resistance, antimicrobial, and mold, mildew and fungus resistance, each formulated into the film. Tell us what you have in mind and we'll tell you what's possible." },
  { k: "Color", v: "We match color to a sample you send, or you can request color swatches of colors we run regularly. Clear film needs no color match." },
  { k: "Documents", v: "A TDS, an SDS and compliance letters are available for every grade. If your quality team needs more, put it on your spec so the quote covers it." },
  { k: "Packaging and freight", v: "Packaging, freight, and customs can impact final costs. You'll discuss your unique needs with our team." },
];

export default function HowToOrderPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.howToOrder.question}
        title="How to order from American Polyfilm."
        lede="Your film is made to order for your project, so your price comes on your quote, along with the minimum and the lead time. If you need a number for a budget sooner, ask us and we can give you a ballpark."
        media={{ src: "/media/warehouse.webp", alt: "Finished rolls staged for shipping in the Branford warehouse", priority: true }}
      >
        <ActionLink href={primaryCta.href} size="lg">{primaryCta.label}</ActionLink>
      </PageIntro>

      <Section>
        <SectionHeading title="From sample to delivery." />
        <div className="mt-10">
          <Timeline
            steps={[
              { title: "The sample", body: "Start with a sample. In-stock film ships within two business days, before you place an order." },
              { title: "The quote", body: "It states the minimum, the price and the lead time. Check each one against your plan before you go further." },
              { title: "The purchase order", body: "A purchase order (PO) is the document your company sends to buy the film. It locks in the spec: color, width, thickness, grade and core type. Because the film is made for you, it can't be returned unless it misses that spec, so check the PO line by line." },
              { title: "Extrusion", body: "We extrude your film to order, and the same team stays with it from start to finish. If the lead time changes, we tell you early." },
              { title: "Documents", body: "A TDS, an SDS and compliance letters are available for every grade. If your receiving inspection needs anything else, ask before the run." },
              { title: "Shipping and arrival", body: "Film ships on skids, in boxes or in crates. The film becomes yours when your carrier signs for it at our dock, so note any damage on the bill of lading." },
            ]}
          />
        </div>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-5" title="Why there's no price list." />
          <Reveal className="text-[1.0625rem] leading-[1.7] text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>We don&apos;t sell film off a shelf. Every run is made for one customer&apos;s spec, so two orders that look alike on paper can cost different amounts. The quickest way to an accurate number is to tell us what the film has to do.</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading title="What makes your price go up or down." intro="The more specifics you know, the closer our quote can be. Don't know everything yet? That's normal. We will help you figure it out." />
        <dl className="mt-12 grid border-t border-foreground md:grid-cols-2">
          {drivers.map((d, i) => (
            <Reveal key={d.k} delay={(i % 2) * 0.05} className="border-b border-border py-8 md:odd:pr-12 md:even:border-l md:even:pl-12">
              <dt className="flex items-baseline gap-4">
                <span className="num font-mono text-[0.875rem] text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[length:var(--fs-h3)] tracking-[-0.01em]">{d.k}</span>
              </dt>
              <dd className="mt-3 pl-10 leading-[1.65] text-muted-foreground">{d.v}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" title="What affects the lead time." />
          <FactRows
            className="lg:col-span-8"
            rows={[
              { term: "How complete the spec is", detail: "Open questions on grade, thickness or width have to be settled before we can schedule your run." },
              { term: "Sample approval", detail: "Samples ship within two business days. The time a sample spends in your testing adds to the schedule too." },
              { term: "Color and additives", detail: "A new color or additive has to be mixed into the material before the film can be extruded." },
              { term: "Width", detail: "Widths we run on our own lines go straight to extrusion. Widths under 6 inches are slit by a partner, which adds time." },
              { term: "Documents", detail: "If your quality team needs anything beyond the TDS, SDS and compliance letters, ask when you send the spec so it's ready when the film is." },
              { term: "Freight", detail: "Add your carrier's transit time to the lead time. The film becomes yours when your carrier signs for it at our dock." },
            ]}
          />
        </div>
      </Section>

      <CtaBand
        title="Need a number for a budget?"
        body="Send the grade, a rough thickness and width, and how much film you expect to use in a year, and tell us it's for a budget. We'll send a number you can plan with, whether it's for a product launch, a business plan or a grant proposal."
        secondary={{ label: "Questions people ask", href: pages.faq.href }}
      />
      <CtaBand action={null} title="If your film misses the spec." body="We issue a return authorization (RMA), then rework the film, credit your account or refund you in full. We cover the rework, freight and handling." />
      <Related keys={["faq", "spec", "quality"]} />
    </>
  );
}
