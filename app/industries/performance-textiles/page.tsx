import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { BarList } from "@/components/blocks/bar-list";
import { DataTable } from "@/components/blocks/data-table";
import { MediaSplit } from "@/components/blocks/media-split";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Statement } from "@/components/blocks/statement";

export const metadata: Metadata = { title: "TPU film for performance textiles", description: pages.textiles.question };

export default function TextilesPage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs("industries")}
        question={pages.textiles.question}
        title="TPU film for laminating and bonding fabric."
        lede="Film made to the thickness, width and hardness your line runs, from a U.S. supplier that ships samples in days, not weeks."
        media={{ src: "/media/winder.webp", alt: "Film winding onto cores at the end of the line", priority: true }}
      />

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-5"
            title={<>Ready to get started? <span className="text-muted-foreground">If you can answer these questions you&apos;re ready to reach out.</span></>}
            intro="Come with answers and we can usually recommend a film on the first call — and ship you a sample within two days."
          />
          <div className="lg:col-span-7">
            <BarList
              items={[
                "How will the film bond to the fabric: heat, adhesive or another method?",
                "Will the finished product get washed or stay wet?",
                "How wide and how thick does the film need to be?",
                "Do you have color requirements?",
              ]}
            />
          </div>
        </div>
      </Section>

      <Section>
        <p className="label mb-6 text-muted-foreground">Picking a film</p>
        <Statement>Yes, polyester TPU costs less. But will your product be washed, flexed or wet most of the time? Then polyether usually lasts longer.</Statement>
        <p className="mt-8 text-[1.0625rem] text-muted-foreground">Not sure? We&apos;ll send both.</p>
      </Section>

      <Section tone="card">
        <SectionHeading title="Width and format." />
        <DataTable
          className="mt-10"
          caption={"Blown and flat die film compared for textile\u00a0lines"}
          head={["Process", "Width", "Finish"]}
          rows={[
            ["Blown film", "Up to about 100 in, depending on thickness", "A slight sheen"],
            ["Flat die film", "Up to 36 in", "Matte"],
          ]}
        />
      </Section>

      <Section>
        <MediaSplit flip media={{ src: "/media/warehouse.webp", alt: "Rolls of film staged in the Branford warehouse" }}>
          <p className="label text-muted-foreground">Made in the U.S.</p>
          <h2 className="display mt-5 text-[length:var(--step-4)]">Our film is made in the USA</h2>
          <p className="mt-6 text-[1.0625rem] leading-[1.65] text-muted-foreground">
            This means faster lead times and local customer service from people in the same building as our production lines.
          </p>
        </MediaSplit>
      </Section>

      <CtaBand tone="blue" title="Test it on your line." body="We'll match film to your fabric and bonding method, then ship samples within days." action="Request textile samples" />
      <Related keys={["outdoor", "processing", "films"]} />
    </>
  );
}
