import type { Metadata } from "next";
import { Confirm } from "@/components/wireframe/confirm";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Customer results", description: pages.customers.question };

const stories = [
  {
    tag: "Athletic and outdoor",
    title: "An apparel brand comes home.",
    body: "The brand was moving production from overseas to the U.S. Instead of a spec sheet, they sent us the product they were already making. We worked out a matching film, samples went back and forth, and today the product sells at major national retailers. They keep reordering.",
    stat: { v: "Retail", k: "On national shelves" },
  },
  {
    tag: "University research",
    title: "A decade with a soft robotics lab.",
    body: "A university lab has used our film to build soft robots for more than 10 years. It's not a big account. It's a good one.",
    stat: { v: "10+", k: "Years of film" },
  },
  {
    tag: "Medical",
    title: "A surgical drape, start to finish.",
    body: "Samples shipped within 48 hours. Then came three months of biocompatibility testing. We didn't chase; we waited, and we were ready when it finished.",
    stat: { v: "48 h", k: "To first samples" },
  },
  {
    tag: "Research",
    title: "Cited in research.",
    body: "A graduate researcher we've supported for three years is naming American Polyfilm in a thesis.",
    stat: { v: "3", k: "Years supported" },
  },
];

export default function CustomersPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("company")}
        question={pages.customers.question}
        title="Products that work because the film does."
        lede={<>Here are a few projects we&apos;re proud of. Names stay out unless the customer has said yes.<Confirm q={9} /></>}
      />

      <Section className="pt-0 md:pt-0">
        <ol>
          {stories.map((s, i) => (
            <Reveal as="li" key={s.title} className="grid gap-8 border-t border-foreground py-12 md:py-16 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="label text-primary">{s.tag}</p>
                <p className="num mt-3 font-mono text-muted-foreground">Story {String(i + 1).padStart(2, "0")}</p>
              </div>
              <div className="lg:col-span-6">
                <h2 className="display text-[length:var(--step-4)]">{s.title}</h2>
                <p className="mt-5 text-[1.0625rem] leading-[1.7] text-muted-foreground">{s.body}</p>
              </div>
              <div className="lg:col-span-3 lg:col-start-10 lg:text-right">
                <p className="num display text-[length:var(--step-3)] text-primary">{s.stat.v}</p>
                <p className="mt-2 text-[0.875rem] text-muted-foreground">{s.stat.k}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="display text-[length:var(--fs-h2)] leading-[1.04] lg:col-span-4">Reviews</h2>
          <div data-wf-graphic="Google reviews, once we start collecting them" className="relative aspect-[16/7] bg-muted lg:col-span-8" />
        </div>
      </Section>

      <CtaBand tone="blue" title="Your product could be next." body="Send what you have. A person replies within one business day." action="Start your project" />
      <Related keys={["company", "outdoor", "medical"]} />
    </>
  );
}
