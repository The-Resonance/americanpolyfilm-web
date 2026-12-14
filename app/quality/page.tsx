import type { Metadata } from "next";
import { Confirm } from "@/components/wireframe/confirm";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { MediaSplit } from "@/components/blocks/media-split";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { FileText, FlaskConical, MapPin, ShieldCheck } from "lucide-react";
import { ApiMark } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Quality and certification", description: pages.quality.question };

export default function QualityPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.quality.question}
        title="A supplier you can defend to quality and purchasing."
        lede={
          <>
            At some point, someone on your team is going to ask, &ldquo;Who are these guys?&rdquo; Here&apos;s what to tell them.
          </>
        }
      />

      {/* The supplier file, after the compliance list pattern (A1: Harvey): heading left, one row per item right */}
      <Section className="pt-8 md:pt-12">
        <div className="grid gap-12 border-t border-foreground pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-muted-foreground">For your supplier file</p>
            <ApiMark className="mt-10 hidden w-36 text-brand lg:block" />
          </div>
          <dl className="lg:col-span-8">
            {[
              { icon: ShieldCheck, term: "Quality system", detail: <>ISO 9001:2015, and ISO certified since 2007. We aren&apos;t ISO 13485 certified. Tell us what your quality team requires and we&apos;ll show you how we support it.<Confirm q={3} /></> },
              { icon: FileText, term: "Documentation", detail: <>A technical data sheet comes with every sample. A TDS, an SDS and compliance letters are available for every grade.<Confirm q={3} note="Certificate of analysis with each lot?" /></> },
              { icon: FileText, term: "Traceability", detail: <Confirm q={3} note="Lot traceability" /> },
              { icon: FlaskConical, term: "Raw materials", detail: "Resin from established resin makers. We don't publish specific suppliers." },
              { icon: FlaskConical, term: "Biocompatibility", detail: <Confirm q={3} note="What data exists" /> },
              { icon: MapPin, term: "Where it's made", detail: <>In our U.S. facility in Branford, Connecticut.<Confirm q={10} /></> },
              { icon: MapPin, term: "Domestic content", detail: <Confirm q={4} note="Berry Amendment" /> },
            ].map((r) => (
              <div key={r.term} className="grid gap-3 border-b border-border py-7 first:pt-0 md:grid-cols-[2.5rem_14rem_1fr] md:gap-6">
                <r.icon aria-hidden className="size-6 text-brand" strokeWidth={1.25} />
                <dt className="text-[length:var(--fs-lead)] tracking-[-0.01em]">{r.term}</dt>
                <dd className="leading-[1.6] text-muted-foreground">{r.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <MediaSplit media={{ src: "/media/rolls-tall.webp", alt: "Finished rolls of film checked and staged for shipping" }}>
          <p className="label text-muted-foreground">When something goes wrong</p>
          <h2 className="display mt-5 text-[length:var(--step-4)]">Every manufacturer has a bad day.</h2>
          <p className="mt-6 text-[1.0625rem] leading-[1.65] text-muted-foreground">
            What matters is what happens next. If there&apos;s a problem with our film, we work it out with you, whether that means remaking the film or issuing a
            credit.
          </p>
        </MediaSplit>
      </Section>

      <Section>
        <Reveal className="grid gap-8 border-t border-foreground pt-10 lg:grid-cols-12">
          <p className="label text-muted-foreground lg:col-span-3">Steady pricing</p>
          <div className="lg:col-span-8">
            <p className="display text-[length:var(--step-4)]">Ask your current supplier how many times your price changed this year.</p>
            <p className="mt-6 text-[1.0625rem] text-muted-foreground">We price fairly, and we keep it steady.</p>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        tone="blue"
        title="The supplier packet."
        body="Our ISO 9001:2015 certificate, a TDS and SDS for every grade, compliance letters and our supplier quality answers."
        action="Request our quality documents"
      />
      <Related keys={["compare", "faq", "firstOrder"]} />
    </>
  );
}
