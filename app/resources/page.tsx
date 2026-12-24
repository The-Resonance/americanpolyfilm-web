import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { crumbs, pages, type PageKey } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { FilmFinder } from "@/components/resources/film-finder";
import { Reveal } from "@/components/site/reveal";
import { Note } from "@/components/blocks/note";
import { TextLink } from "@/components/site/action-link";

export const metadata: Metadata = {
  title: "Resources for TPU film buyers",
  description: "Free tools and guides for engineers and buyers specifying TPU film: a film finder, the spec checklist, a glossary and straight answers.",
};

// Dec 23 (Lizzie and John): keep it on one page and simplify. The film finder runs right here;
// the pilot planner, supplier packet, second source guide and Argotec page are gone.
const guides: PageKey[] = ["compare", "tpuVsOther", "glossary", "checklist", "faq"];
// John's wording for this list (Dec 18), where it differs from the sitemap question.
const guideLine: Partial<Record<PageKey, string>> = {
  compare: "What should I ask a TPU film supplier before I order?",
  faq: "What do people ask before ordering TPU film?",
};

export default function ResourcesPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.resources.question}
        title="Welcome to our TPU film resource center."
        lede="We have tools and guides built from the questions we get asked by engineers, buyers, researchers and inventors. Whether you buy from us or someone else, you deserve all the information up front."
      />

      <div className="shell pb-[clamp(3.5rem,2.5rem+4vw,7rem)]">
        <Note title="New to TPU film? Start here.">
          <ol className="list-decimal space-y-2 pl-5">
            <li>Learn the words in the <TextLink href={pages.glossary.href}>TPU film glossary</TextLink>.</li>
            <li>Answer five questions in the <TextLink href={pages.filmFinder.href}>film finder</TextLink> for a starting grade.</li>
            <li>Fill in what you can on the <TextLink href={pages.checklist.href}>TPU film checklist</TextLink>, and send it to us.</li>
          </ol>
        </Note>
      </div>

      <Section tone="card">
        <p className="label text-muted-foreground">Tool</p>
        <h2 className="display mt-3 text-[length:var(--fs-h1)] leading-[1.02]">Film finder</h2>
        <p className="mt-4 max-w-[40ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">Five questions about your product, and you get a starting grade, hardness and finish.</p>
        <div className="mt-12">
          <FilmFinder />
        </div>
      </Section>

      <Section>
        <SectionHeading title="Guides." />
        <ul className="mt-10">
          {guides.map((k, i) => (
            <Reveal as="li" key={k} delay={i * 0.04} className="border-t border-border last:border-b">
              <Link href={pages[k].href} className="group grid items-center gap-2 py-7 md:grid-cols-[minmax(0,16rem)_1fr_auto] md:gap-10">
                <span className="">{pages[k].title}</span>
                <span className="text-[length:var(--fs-lead)] leading-[1.4] text-muted-foreground transition-colors group-hover:text-foreground">{guideLine[k] ?? pages[k].question}</span>
                <ArrowRight aria-hidden className="hidden size-5 text-primary transition-transform duration-200 group-hover:translate-x-1 md:block" strokeWidth={1.5} />
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand title="Ready to move forward?" body="Half a spec is fine." />
    </>
  );
}
