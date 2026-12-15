import type { Metadata } from "next";
import Image from "next/image";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Statement } from "@/components/blocks/statement";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Matte TPU film", description: pages.matte.question };

const diffs = [
  { k: "A matte finish", v: "Blown film has a slight sheen. Flat die film doesn't." },
  { k: "No processing aids", v: "Some medical uses, such as vacuum formed packaging, require that." },
  { k: "Up to 36 inches wide", v: "Wider than that, and blown film is your\u00a0answer." },
];

export default function MattePage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs("films")}
        question={pages.matte.question}
        title="Matte TPU film, made on our flat die line."
        lede="The finish isn't the only difference. Flat die film can be made without processing aids, and that makes it possible to use film where blown film can't go."
        media={{ src: "/media/film-rollers.webp", alt: "Flat film running across rollers on the flat die line", priority: true }}
      />

      <section className="on-ink bg-ink text-ink-foreground">
        <div className="shell pt-12 md:pt-20">
          <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">What&apos;s different about it</h2>
        </div>
        <div className="shell grid md:grid-cols-3">
          {diffs.map((d, i) => (
            <Reveal key={d.k} delay={i * 0.05} className="border-t border-ink-line py-12 md:border-l md:border-t-0 md:px-8 md:py-20 md:first:border-l-0 md:first:pl-0">
              <p className="num font-mono text-primary">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="display mt-6 text-[length:var(--step-3)]">{d.k}</h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.6] text-ink-muted">{d.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <Image src="/media/nip.webp" alt="The nip and take off deck where film leaves the line" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label text-muted-foreground">New line, experienced hands</p>
            <Statement className="mt-6">Yes, the line is new for us. The people running it aren&apos;t new to flat die film.</Statement>
            <p className="measure mt-8 text-[1.0625rem] leading-[1.65] text-muted-foreground">
              Our team has spent years making it, and that experience is why we added the line.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading
          title="Is matte film right for you?"
          intro="It makes sense if you need a matte surface or film without processing aids, at 36 inches or narrower. Still deciding? We'll send matte and glossy samples so you can compare them in your own hands."
        />
      </Section>

      <CtaBand tone="blue" title="Compare them in your hands." body="Matte and glossy, side by side, shipped within days." action="Request matte film samples" />
      <Related keys={["films", "medical", "processing"]} />
    </>
  );
}
