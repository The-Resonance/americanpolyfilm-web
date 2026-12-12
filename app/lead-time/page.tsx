import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { FactRows } from "@/components/blocks/fact-rows";
import { Steps } from "@/components/blocks/steps";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Statement } from "@/components/blocks/statement";

export const metadata: Metadata = { title: "Made to order lead time", description: pages.leadTime.question };

export default function LeadTimePage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs()}
        question={pages.leadTime.question}
        title="The date comes on your quote, and it holds."
        lede="It depends on your spec and what's already scheduled on the line. Every quote gives a ship date for that order, and we tell you early if it moves."
        media={{ src: "/media/rolls-tall.webp", alt: "Rolls of finished film stacked and ready to ship", priority: true }}
      />

      <Section tone="ink">
        <p className="label text-ink-muted">Why the date comes on the quote</p>
        <Statement className="mt-6">A number on a web page can&apos;t know your spec, or the runs already scheduled ahead of it.</Statement>
        <p className="mt-8 max-w-[56ch] text-[1.0625rem] leading-[1.65] text-ink-muted">That&apos;s why every quote carries a ship date for that order. Plan your build around it.</p>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" title="What affects the date." />
          <FactRows
            className="lg:col-span-8"
            rows={[
              { term: "How complete the spec is", detail: "Open questions on grade, gauge or width have to be settled before a run can be scheduled." },
              { term: "Sample approval", detail: "Samples ship within two business days. The time a sample spends in your testing adds to the schedule too." },
              { term: "Color and additives", detail: "A new color or additive has to be compounded before the film can be extruded." },
              { term: "Width", detail: "Widths we run on our own lines go straight to extrusion. Narrower widths are slit by a partner, which adds time." },
              { term: "Documents", detail: "If your quality team needs anything beyond the TDS, SDS and compliance letters, ask with the spec so it's ready when the film is." },
              { term: "Freight", detail: "Add your carrier's transit time to the ship date. You take title when your carrier signs for the film at our dock." },
            ]}
          />
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading title="How to keep your date." />
        <Steps
          className="mt-14"
          steps={[
            { title: "Send the spec early", body: "Even an incomplete one. Gaps can be closed while the sample is out." },
            { title: "Give a needed by date", body: "Use the date your build needs film in hand, and put it on the form." },
            { title: "Test the sample quickly", body: "Run it through your process as soon as it arrives and tell us what you found." },
            { title: "Tell us when your date moves", body: "Programs slip and pull in. We tell you early if our date moves, and it helps when you do the same." },
          ]}
        />
      </Section>

      <CtaBand tone="blue" title="Put your needed by date on the form." action="Send your spec" />
      <Related keys={["firstOrder", "minimum", "spec"]} />
    </>
  );
}
