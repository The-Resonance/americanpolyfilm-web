import type { Metadata } from "next";
import { Confirm } from "@/components/wireframe/confirm";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { SpecGrid, LogoSlot } from "@/components/blocks/spec-grid";
import { Section } from "@/components/blocks/section";
import { MediaSplit } from "@/components/blocks/media-split";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { VideoFeature } from "@/components/blocks/video-feature";

export const metadata: Metadata = { title: "Quality and certification", description: pages.quality.question };

export default function QualityPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.quality.question}
        title="A supplier you can trust. Quality you can count on."
      />

      {/* The supplier file, after the compliance list pattern (A1: Harvey): heading left, one row per item right */}
      <Section>
        <div className="grid gap-12 border-t border-foreground pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-muted-foreground">For your supplier file</p>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:mt-10">
              <LogoSlot name="ISO 9001:2015" />
              <LogoSlot name="Registrar mark" />
            </div>
          </div>
          <SpecGrid
            className="lg:col-span-8"
            items={[
              { glyph: "seal", term: "Quality system", detail: <>ISO 9001:2015, and ISO certified since 2007. Tell us what your quality team requires and we&apos;ll show you how we support it.<Confirm q={3} /></> },
              { glyph: "document", term: "Documentation", detail: <>A technical data sheet comes with every sample.<Confirm q={3} note="Certificate of analysis with each lot?" /></> },
              { glyph: "rolls", term: "Traceable domestic supply", detail: <><Confirm q={3} note="Lot traceability" /> <Confirm q={4} note="Berry Amendment" /></> },
              { glyph: "pellets", term: "Raw materials", detail: "We source from established resin makers." },
              { glyph: "checklist", term: "Biocompatibility", detail: <Confirm q={3} note="What data exists" /> },
              { glyph: "plant", term: "Made in the USA since 1998", detail: "All film is made to order in our custom facility in Branford,\u00a0Connecticut." },
            ]}
          />
        </div>
      </Section>

      <Section>
        <MediaSplit media={{ src: "/media/rolls-tall.webp", alt: "Finished rolls of film checked and staged for shipping" }}>
          <p className="label text-muted-foreground">Have a question?</p>
          <h2 className="display mt-5 text-[length:var(--step-4)]">We make sure everything is done right, every time.</h2>
          <p className="mt-6 text-[1.0625rem] leading-[1.65] text-muted-foreground">
            If there&apos;s a problem with your order, we work it out with you directly. Have a question? Give us a&nbsp;call.
          </p>
        </MediaSplit>
      </Section>

      {/* From the January shoot plan (John, Dec 16) */}
      <VideoFeature title="The claims we make, and how we keep them." line="Each promise on the site, with how it actually works day to day." video="Video: Paul Cassella on the claims we make (90 s)" />
      <CtaBand
        title="The supplier packet."
        body="Our ISO 9001:2015 certificate and a TDS and SDS for every grade."
        action="Request our quality documents"
      />
      <Related keys={["compare", "faq", "howToOrder"]} />
    </>
  );
}
