import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";
import { PacketForm } from "@/components/resources/packet-form";

export const metadata: Metadata = {
  title: "Supplier packet",
  description: "The documents a quality team asks a new TPU film supplier for: ISO 9001:2015 certificate, TDS, SDS, compliance letters and a capability summary.",
};

const contents = [
  { k: "ISO 9001:2015 certificate", v: "Our quality system has been ISO certified since 2007." },
  { k: "TDS and SDS", v: "The technical and safety data sheets for the grade you're looking at." },
  { k: "Compliance letters", v: "The letters available for that grade. If you need something else, ask with your spec." },
  { k: "Capability summary", v: "1 to 40 mil, up to about 100 inches wide, 70 to 95 Shore A, blown and flat die film." },
  { k: "How ordering works", v: "Minimums, samples, how the ship date is set, packaging and freight terms." },
  { k: "How to reach us", v: "Phone, email and the plant address in Branford, for your approved supplier file." },
];

export default function SupplierPacketPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("resources")}
        question={pages.supplierPacket.question}
        title="The supplier packet, for your quality team."
        lede="Everything a quality or purchasing team asks a new film supplier for before an approval, in one packet addressed to your company."
      />
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display text-[length:var(--fs-h2)] leading-[1.05]">What&apos;s inside.</h2>
            <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {contents.map((c, i) => (
                <Reveal as="li" key={c.k} delay={(i % 2) * 0.05} className="grid grid-cols-[2.25rem_1fr] gap-3">
                  <span aria-hidden className="cut-8 num flex size-7 items-center justify-center bg-accent font-mono text-[0.75rem] text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{c.k}</h3>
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
