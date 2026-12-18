import type { Metadata } from "next";
import { crumbs, pages, primaryCta } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { DataTable } from "@/components/blocks/data-table";
import { TabTable } from "@/components/blocks/tab-table";
import { FactRows } from "@/components/blocks/fact-rows";
import { Steps } from "@/components/blocks/steps";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";
import { Note } from "@/components/blocks/note";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { ActionLink, TextLink } from "@/components/site/action-link";

export const metadata: Metadata = { title: "Processing and fabricating TPU film", description: pages.processing.question };

// The same table as data for the phone picker; null reads "Ask us".
const processRows = [
  { tab: "RF and ultrasonic welding", items: [{ k: "Polyether", v: "Welds easily" }, { k: "Polyester", v: "RF and ultrasonic weldable" }, { k: "Aliphatic", v: null }] },
  { tab: "Heat activated bonding", items: [{ k: "Polyether", v: null }, { k: "Polyester", v: "Acts as an adhesive when heated" }, { k: "Aliphatic", v: null }] },
  { tab: "Lamination", items: [{ k: "Polyether", v: "Rated excellent. Often the adhesive or barrier layer in a multilayer build" }, { k: "Polyester", v: "Rated excellent. Laminated to fabric, it makes the fabric weldable" }, { k: "Aliphatic", v: "Formulated for lamination and adhesion" }] },
  { tab: "Bonding to other materials", items: [{ k: "Polyether", v: "Can be formulated for solvent based adhesives and PVC" }, { k: "Polyester", v: null }, { k: "Aliphatic", v: "Compatible with polyether, polyester, PVC and other substrates" }] },
];

const ask = <span className="font-mono text-[0.875rem] text-muted-foreground">Ask us</span>;

export default function ProcessingPage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs("films")}
        question={pages.processing.question}
        title={<>Film that <RotatingWord words={["welds", "bonds", "laminates"]} /> the way your product needs.</>}
        lede="We make the film. Welding, bonding, laminating and cutting turn it into your product. Here's how each TPU grade handles each step, and who does what."
        media={{ src: "/media/roller-blue.webp", alt: "TPU film running over a blue roller", priority: true }}
      >
        <ActionLink href={primaryCta.href} size="lg">{primaryCta.label}</ActionLink>
        <TextLink href={pages.checklist.href}>Download the spec checklist</TextLink>
      </PageIntro>

      <Section tone="card">
        <Note className="mb-14 bg-background" title="New to film processing?">
          <p>We make film by extrusion. We melt TPU pellets, push the melt through a die and wind the finished film onto rolls. Anything that happens after that, like sealing two layers into a bag or bonding film to fabric, is processing. Most products need at least one processing step, and the needs of your project will decide what happens next.</p>
        </Note>
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-5" title="What we do, and what we arrange." />
          <Reveal className="space-y-5 text-[1.0625rem] leading-[1.7] text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p className="text-foreground">We extrude film to order. For the steps after extrusion, such as welding, die cutting, laminating and applying carrier sheets, we can help you find a partner.</p>
            <p>When you send your spec, list every step the film goes through after it leaves us. If you&apos;re not sure, we can help you. That way, you understand everything that goes into your finished part.</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Which grade for which process." intro="Where a cell says Ask us, talk to us before you plan around it." />
        <div className="md:hidden">
          <TabTable label="Process" rows={processRows} />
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
              { term: "Heat sealing", detail: "Heat and pressure melt two layers of film together. Polyester acts as an adhesive when heated. The right settings depend on your equipment, the thickness and the grade, so dial them in on a sample." },
              { term: "RF and ultrasonic welding", detail: "Radio waves or high frequency vibration heat the film from inside and fuse it. Polyester is RF and ultrasonic weldable, and polyether welds easily. Both can be welded into irregular shapes." },
              { term: "Lamination", detail: "Film is bonded to another layer, usually fabric, to make one material. Polyether is easy to laminate. Polyester laminated to fabric makes the fabric weldable. Aliphatic is compatible with polyether, polyester and PVC." },
              { term: "Die cutting", detail: "A shaped blade cuts parts from the film, like a cookie cutter. We can help you find a precision die cutter. Send the part drawing with your spec so the thickness and the cut are planned together." },
              { term: "Vacuum forming and thermoforming", detail: "Heated film is pulled over a mold to take its shape. TPU film keeps its flexibility and performance after forming. Our matte flat die film is made without processing aids, which some medical packaging requires." },
              { term: "Adhesive coating and liners", detail: "We can help you find a partner for adhesive coating. Tell us how the film gets processed and we'll tell you whether you need a liner." },
              { term: "Other finishing", detail: "We can also help you find partners for metalizing, custom fabricating, sheeted and packaged film, and clean room ready film." },
            ]}
          />
        </div>
      </Section>

      <Section>
        <SectionHeading title="Before you run production." intro="There's no substitute for real world testing." />
        <Steps
          className="mt-14"
          steps={[
            { title: "Get a sample", body: "In-stock film ships within two business days. You get about two square yards." },
            { title: "Run it on your own equipment", body: "Seal, weld, laminate or cut it the way production will. No production line yet? Test it the way your prototype will be built." },
            { title: "Tell us what you saw", body: "Send the settings you used and what held or failed. Our engineers work with you directly to fine tune the film." },
            { title: "Lock the spec", body: "Your purchase order names the color, width, thickness, grade and core type, so get those right before you order." },
          ]}
        />
      </Section>

      <CtaBand title="List every step after extrusion." body="That way your quote covers the whole route to a finished part." />
      <Related keys={["films", "checklist", "spec"]} />
    </>
  );
}
