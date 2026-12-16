import type { Metadata } from "next";
import Image from "next/image";
import { Confirm } from "@/components/wireframe/confirm";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { BarList } from "@/components/blocks/bar-list";
import { Statement } from "@/components/blocks/statement";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";

export const metadata: Metadata = { title: "TPU film for defense programs", description: pages.defense.question };

export default function DefensePage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs("industries")}
        question={pages.defense.question}
        // John: the line breaks read strangely, so the title breaks only between its two phrases
        title={<><span className="whitespace-nowrap">U.S. made TPU film</span> <span className="whitespace-nowrap">for defense programs.</span></>}
        lede={<>Every roll is extruded in our U.S. facility. If your program needs domestic supply and a supplier that answers the phone, we&apos;re the place to start.<Confirm q={7} /></>}
        media={{ src: "/media/rolls-crop.webp", alt: "Finished rolls of heavy gauge TPU film", priority: true }}
      />

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <p className="label text-muted-foreground lg:col-span-3">Domestic by design</p>
          <div className="lg:col-span-9">
            <Statement>We don&apos;t import film and relabel it. We make it here.</Statement>
            <p className="measure mt-8 text-[1.0625rem] leading-[1.65] text-muted-foreground">
              For programs with domestic content requirements, that&apos;s one less thing to worry about.
            </p>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-3 md:gap-4">
          {[
            { src: "/media/hopper.webp", alt: "Resin going into the extruder in Branford" },
            { src: "/media/tower.webp", alt: "The blown film bubble rising on our line" },
            { src: "/media/winder.webp", alt: "Film winding onto a roll" },
          ].map((m, i) => (
            <div key={m.src} className={`relative overflow-hidden bg-muted ${i === 0 ? "col-span-2 aspect-[16/9] md:col-span-1 md:aspect-[4/5]" : "aspect-[4/5]"}`}>
              <Image src={m.src} alt={m.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="photo-grade object-cover" />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-5" title="Where TPU film fits." />
          <div className="lg:col-span-7">
            <BarList items={["Flame retardant film for protective gear and shelters", "Inflatables and bladders", "Protective garments and bonded textiles"]} />
          </div>
        </div>
      </Section>

      <CtaBand
        title="Don't see it? Ask."
        body="Our flat die line has opened doors to new kinds of film. If your program needs something not listed here, ask. The worst we'll say is no, and we'll say it quickly."
        action="Talk to us about your program"
      />
      <Related keys={["quality", "industrial", "contact"]} />
    </>
  );
}
