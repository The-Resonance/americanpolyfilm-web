import type { Metadata } from "next";
import Image from "next/image";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "TPU film for athletic and outdoor gear", description: pages.outdoor.question };

const story = [
  { k: "The call", v: "An apparel brand was moving production from overseas to the U.S." },
  { k: "The brief", v: "Instead of a spec sheet, they sent us the product they were already making." },
  { k: "The work", v: "We worked out a matching film, and samples went back and forth." },
  { k: "Today", v: "That product is on shelves at major national retailers." },
];

export default function OutdoorPage() {
  return (
    <>
      <PageIntro
        variant="blue"
        crumbs={crumbs("industries")}
        question={pages.outdoor.question}
        title="TPU film for gear that gets worn hard."
        lede="Seams, bonded layers, shapewear and protective garments. Film that stretches, seals and holds up, from people who will work through the details with your product team."
      />

      <Section>
        <p className="label text-muted-foreground">Where it shows up</p>
        <ul className="mt-8">
          {["Seams in jackets and outerwear", "Bonded garments, intimates and shapewear", "Protective layers in outdoor and athletic gear"].map((t, i) => (
            <Reveal as="li" key={t} delay={i * 0.05} className="flex items-baseline gap-6 border-t border-border py-7 last:border-b">
              <span className="num font-mono text-primary">{String(i + 1).padStart(2, "0")}</span>
              <span className="display text-[length:var(--step-4)]">{t}</span>
            </Reveal>
          ))}
        </ul>
      </Section>

      <section className="on-ink grain bg-ink text-ink-foreground">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[360px]">
            <Image src="/media/roller-blue.webp" alt="TPU film running over a blue roller" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="bleed-r py-20 md:py-28 lg:pl-16">
            <p className="label text-brand">One of our favorite projects</p>
            <h2 className="display mt-6 max-w-[16ch] text-[length:var(--step-5)]">It started with a phone call.</h2>
            <dl className="mt-12 max-w-xl">
              {story.map((s) => (
                <Reveal key={s.k} className="grid grid-cols-[7rem_1fr] gap-6 border-t border-ink-line py-5">
                  <dt className="label pt-1 text-ink-muted">{s.k}</dt>
                  <dd className="text-[1.0625rem] leading-[1.55]">{s.v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading title="Why TPU." />
        <div className="mt-12 grid gap-px bg-border md:grid-cols-2">
          <Reveal className="bg-background py-8 md:pr-12">
            <h3 className="display text-[length:var(--step-3)]">Polyether</h3>
            <p className="mt-4 text-[1.0625rem] leading-[1.6] text-muted-foreground">Soft and stretchy, and it holds up to moisture over time.</p>
          </Reveal>
          <Reveal delay={0.06} className="bg-background py-8 md:pl-12">
            <h3 className="display text-[length:var(--step-3)]">Aliphatic</h3>
            <p className="mt-4 text-[1.0625rem] leading-[1.6] text-muted-foreground">Stays clear outdoors without yellowing. Both come in custom colors.</p>
          </Reveal>
        </div>
      </Section>

      <CtaBand title="Send us what you're making." body="A finished product works as well as a spec sheet. We'll work out a film that matches it." action="Send us what you're making" />
      <Related keys={["textiles", "customers", "films"]} />
    </>
  );
}
