import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";
import { PacketForm } from "@/components/resources/packet-form";
import { Confirm } from "@/components/wireframe/confirm";

export const metadata: Metadata = {
  title: "Supplier packet",
  description: "The documents a quality team asks a new TPU film supplier for: ISO 9001:2015 certificate, TDS, SDS, compliance letters and a capability summary.",
};

const contents: { k: string; v: React.ReactNode }[] = [
  { k: "ISO 9001:2015 certificate", v: <>Our quality system has been ISO certified since 2007.<Confirm q={3} /></> },
  { k: "TDS and SDS", v: "The technical data sheet lists the grade's measured properties. The safety data sheet covers handling and storage." },
  { k: "Compliance letters", v: "The letters available for that grade. If you need something else, ask with your spec." },
  { k: "Capability summary", v: "1 to 40 mil thick, up to about 100 inches wide, on the Shore A scale, in blown and flat die film." },
  { k: "How ordering works", v: "Minimums, samples, how the ship date is set, and packaging and freight terms." },
  { k: "How to reach us", v: "Phone, email and our plant address in Branford, for your approved supplier file." },
];

export default function SupplierPacketPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("resources")}
        question={pages.supplierPacket.question}
        title="Everything your quality team will ask us for, in one packet."
        lede="Our certificate, data sheets and supplier answers, addressed to your company and ready for your approved supplier file."
      />
      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-5" title="Why it matters." />
          <Reveal className="text-[1.0625rem] leading-[1.7] text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>Most companies won&apos;t buy from a new supplier until their quality or purchasing team approves it. That review can take longer than testing the film. Request the packet with your first sample, so the paperwork and the testing move at the same time.</p>
          </Reveal>
        </div>
      </Section>
      <Section>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display text-[length:var(--fs-h2)] leading-[1.05]">What&apos;s inside.</h2>
            <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {contents.map((c, i) => (
                <Reveal as="li" key={c.k} delay={(i % 2) * 0.05} className="grid grid-cols-[2.25rem_1fr] gap-3">
                  <span aria-hidden className="num flex size-7 items-center justify-center bg-accent font-mono text-[0.75rem] text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="">{c.k}</h3>
                    <p className="mt-1.5 leading-[1.6] text-muted-foreground">{c.v}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <PacketForm />
            </div>
          </div>
        </div>
      </Section>
      <Related keys={["quality", "secondSource", "spec"]} />
    </>
  );
}
