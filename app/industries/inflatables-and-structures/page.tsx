import type { Metadata } from "next";
import { Confirm } from "@/components/wireframe/confirm";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { MediaSplit } from "@/components/blocks/media-split";
import { Statement } from "@/components/blocks/statement";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "TPU film for inflatables and structures", description: pages.inflatables.question };

export default function InflatablesPage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs("industries")}
        question={pages.inflatables.question}
        title="TPU film for inflatables. Start with what's inside."
        lede="The right film depends on what it's holding and for how long. Helium and air don't behave the same way, so the film shouldn't be the same either."
        media={{ src: "/media/bubble-top.webp", alt: "Looking down into the blown film bubble from the tower platform", priority: true }}
      />

      <div className="shell pb-10 md:pb-14">
        <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">Helium or air?</h2>
      </div>
      <section className="grid md:grid-cols-2">
        <Reveal className="on-brand bg-primary bleed-l py-20 text-brand-foreground md:py-28">
          <p className="label text-brand-foreground/85">If it holds</p>
          <p className="display mt-6 text-[length:var(--fs-h1)]">Helium</p>
          <p className="mt-8 max-w-sm text-[length:var(--fs-lead)] leading-[1.45]">Polyester TPU usually holds it better.</p>
        </Reveal>
        <Reveal delay={0.06} className="on-ink bg-ink bleed-r py-20 text-ink-foreground md:py-28">
          <p className="label text-ink-muted">If it holds</p>
          <p className="display mt-6 text-[length:var(--fs-h1)]">Air</p>
          <p className="mt-8 max-w-sm text-[length:var(--fs-lead)] leading-[1.45] text-ink-foreground/90">
            Polyether TPU is often the better fit, especially where flexibility matters.
          </p>
        </Reveal>
      </section>
      <div className="shell py-8">
        <p className="text-muted-foreground">Either way, we&apos;ll send both so you can test.</p>
      </div>

      <Section className="pt-8 md:pt-12">
        <MediaSplit media={{ src: "/media/tower.webp", alt: "The blown film tower rising through the plant" }} ratio="aspect-[4/5]">
          <p className="label text-muted-foreground">Fewer seams</p>
          <h2 className="display mt-5 text-[length:var(--step-4)]">Wider film, fewer places to leak.</h2>
          <p className="mt-6 text-[1.0625rem] leading-[1.65] text-muted-foreground">
            Blown film runs up to about 100 inches wide, depending on thickness. Wider film means fewer seams on big panels, and fewer places to leak.
          </p>
        </MediaSplit>
      </Section>

      <Section tone="card">
        <p className="label text-muted-foreground">Soft robotics, too</p>
        <Statement className="mt-6">For more than a decade, university labs have used our film to build soft robots. No, really.<Confirm q={9} /></Statement>
      </Section>

      <CtaBand tone="blue" title="Test both films." body="Tell us what it holds and for how long. We'll ship candidates within days." action="Request inflatable samples" />
      <Related keys={["films", "processing", "customers"]} />
    </>
  );
}
