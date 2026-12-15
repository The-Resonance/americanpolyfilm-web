import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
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
        lede="The finish isn't the only difference. Flat die film can be made without processing aids, and that could make it the right fit for your project."
        media={{ src: "/media/film-rollers.webp", alt: "Flat film running across rollers on the flat die line", priority: true }}
      />

      <section className="on-ink bg-ink text-ink-foreground">
        <div className="shell pt-12 md:pt-20">
          <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">What&apos;s different about matte film</h2>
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

      {/* With the "new line" module cut, the question gets the full section: large heading left, the answer right. */}
      <Section tone="card">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-6">
            <h2 className="display text-[length:var(--fs-h2)]">Is matte film right for&nbsp;you?</h2>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5 lg:col-start-8">
            <p className="text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">
              Matte film makes sense if you need film without processing aids, at 36 inches or narrower. Not sure? We&apos;ll send you a sample so you can see it&nbsp;first-hand.
            </p>
          </Reveal>
        </div>
      </Section>

      <CtaBand tone="blue" title="Compare them in your hands." body="Matte and glossy, side by side, shipped within days." action="Request matte film samples" />
      <Related keys={["films", "medical", "processing"]} />
    </>
  );
}
