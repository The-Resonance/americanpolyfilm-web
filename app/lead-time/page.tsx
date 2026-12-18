import type { Metadata } from "next";
import { crumbs, pages, primaryCta } from "@/lib/site";
import { ActionLink } from "@/components/site/action-link";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { FactRows } from "@/components/blocks/fact-rows";
import { Steps } from "@/components/blocks/steps";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";

export const metadata: Metadata = { title: "Made to order lead time", description: pages.leadTime.question };

export default function LeadTimePage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs()}
        question={pages.leadTime.question}
        title="We'll give you a date, and we'll stick to it."
        lede="Every quote gives a ship date for that order. If it moves, we tell you early."
        media={{ src: "/media/rolls-tall.webp", alt: "Rolls of finished film stacked and ready to ship", priority: true }}
      >
        <ActionLink href={primaryCta.href} size="lg">{primaryCta.label}</ActionLink>
      </PageIntro>

      <CtaBand
        action={null}
        title="Why we don't post one lead time."
        body="Made to order means your film doesn't exist yet when you ask for it. We extrude it for you, in line with the runs already on our schedule. A number on a web page can't know your spec or what's ahead of it, so every quote carries a real ship date for your order. Plan your build around that date."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" title="What affects the date." />
          <FactRows
            className="lg:col-span-8"
            rows={[
              { term: "How complete the spec is", detail: "Open questions on grade, thickness or width have to be settled before we can schedule your run." },
              { term: "Sample approval", detail: "Samples ship within two business days. The time a sample spends in your testing adds to the schedule too." },
              { term: "Color and additives", detail: "A new color or additive has to be mixed into the material before the film can be extruded." },
              { term: "Width", detail: "Widths we run on our own lines go straight to extrusion. Widths under 6 inches are slit by a partner, which adds time." },
              { term: "Documents", detail: "If your quality team needs anything beyond the TDS, SDS and compliance letters, ask when you send the spec so it's ready when the film is." },
              { term: "Freight", detail: "Add your carrier's transit time to the ship date. The film becomes yours when your carrier signs for it at our dock." },
            ]}
          />
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading title="How to keep your date." />
        <Steps
          className="mt-14"
          steps={[
            { title: "Send the spec early", body: "Even an incomplete one. We can close the gaps while your sample is out." },
            { title: "Tell us your needed by date", body: "Use the date your build needs film in hand, and put it on the form." },
            { title: "Test the sample quickly", body: "Run it through your process as soon as it arrives, and tell us what you found." },
            { title: "Tell us when your date moves", body: "Programs slip and pull in. We tell you early if our date moves, and it helps when you do the same." },
          ]}
        />
      </Section>

      <CtaBand title="Put your needed by date on the form." />
      <Related keys={["firstOrder", "minimum", "spec"]} />
    </>
  );
}
