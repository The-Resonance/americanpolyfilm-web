import type { Metadata } from "next";
import { Confirm } from "@/components/wireframe/confirm";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { BarList } from "@/components/blocks/bar-list";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Argotec alternatives for medical TPU film", description: pages.argotec.question };

const reasons = [
  { k: "A second source", v: "Many medical device teams qualify two film suppliers. One supplier is a single point of failure." },
  { k: "Sample speed", v: "R&D schedules don't wait on a requisition queue." },
  { k: "Minimums and pricing", v: "Some projects just don't fit a large supplier's priorities." },
];

export default function ArgotecPage() {
  return (
    <>
      <PageIntro
        variant="split"
        crumbs={crumbs("compare")}
        question={pages.argotec.question}
        title="Looking for an alternative to Argotec for medical TPU film?"
        lede={<>Argotec is a long established name in TPU film, and it&apos;s now part of Mativ. Plenty of teams are happy there. But if you need medical film made to order, with faster samples and a direct line to the people making it, here&apos;s how we compare.<Confirm q={8} /></>}
        media={{ src: "/media/bubble-frost.webp", alt: "Clear TPU film rising through the frost line of the blown film tower", priority: true }}
      />

      <Section tone="card">
        <SectionHeading title="Why teams look for an alternative." />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.k} delay={i * 0.05} className="border-t-2 border-foreground pt-6">
              <h3 className="text-[length:var(--fs-h3)] leading-tight tracking-[-0.01em]">{r.k}</h3>
              <p className="mt-4 leading-[1.65] text-muted-foreground">{r.v}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-5" title="What we offer medical teams." />
          <div className="lg:col-span-7">
            <BarList
              items={[
                "In stock samples ship within two business days",
                "Polyester, polyether and aliphatic TPU, plus antimicrobial additives",
                "Flat die film without processing aids, for vacuum formed packaging",
                "Made in the U.S., with direct access to the people who know the film",
              ]}
            />
          </div>
        </div>
      </Section>

      <CtaBand tone="blue" title="Don't take our word for it." body="Run our supplier checklist on both of us, and go with the better fit." action="Request medical samples" />
      <Related keys={["medical", "bigVsMto", "quality"]} />
    </>
  );
}
