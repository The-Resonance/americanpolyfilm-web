import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { crumbs, pages, type PageKey } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Reveal } from "@/components/site/reveal";
import { Note } from "@/components/blocks/note";
import { TextLink } from "@/components/site/action-link";

export const metadata: Metadata = {
  title: "Resources for TPU film buyers",
  description: "Free tools and guides for engineers and buyers specifying TPU film: a film finder, a pilot run planner, the spec checklist and a supplier packet.",
};

// John (Dec 16): the compare pages live under Resources now, so they list here too.
const guides: PageKey[] = ["compare", "bigVsMto", "argotec", "tpuVsOther", "secondSource", "glossary", "faq"];
// John's wording for this list (Dec 18), where it differs from the sitemap question.
const guideLine: Partial<Record<PageKey, string>> = {
  compare: "What should I ask a TPU film supplier before I order?",
  secondSource: "How do I add a second TPU film supplier without stopping production?",
  faq: "What do people ask before ordering TPU film?",
};

export default function ResourcesPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.resources.question}
        title="Tools and guides to finish your spec."
        lede="Built from the questions engineers, buyers, researchers and inventors ask us before their first order. Use them with or without talking to us."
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

      {/* The tools, after Digital Metal's guide feature (A1): one full bleed film image for the finder,
          then two hairline cells. White page, square corners, one electric blue button. */}
      <section className="pb-[clamp(3.5rem,2.5rem+4vw,7rem)]">
        <Reveal>
          {/* No text over the image: the photo on top, the words under it on the page */}
          <Link href={pages.filmFinder.href} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink sm:aspect-[16/9] lg:aspect-[21/9]">
              <Image src="/media/film-light.webp" alt="" fill sizes="100vw" className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]" />
            </div>
            <div className="shell pt-10 md:pt-14">
              <p className="label text-muted-foreground">Tool</p>
              <h2 className="display mt-3 text-[length:var(--fs-h1)] leading-[1.02]">Film finder</h2>
              <p className="mt-4 max-w-[40ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">Five questions about your product, and you get a starting grade, hardness and finish.</p>
              <span className="mt-7 inline-flex h-10 items-center bg-primary px-4 text-[0.875rem] text-primary-foreground transition-colors group-hover:bg-ink">Find your film</span>
            </div>
          </Link>
        </Reveal>
        <div className="shell grid md:grid-cols-2">
          {[
            { href: pages.pilotRun.href, label: "Calculator", title: "Pilot run planner", body: "Enter your parts and thickness to see how many pounds, square yards and yards of film you need.", cta: "Plan a pilot" },
            { href: pages.checklist.href, label: "Checklist", title: "The TPU film checklist", body: "The ten things a spec needs, and what each one changes. Print it or work through it here.", cta: "Open the checklist" },
          ].map((t, i) => (
            <Reveal key={t.title} delay={i * 0.05} className={i === 0 ? "border-b border-border md:border-b-0 md:border-r" : ""}>
              <Link href={t.href} className={`group flex h-full flex-col justify-between gap-12 pt-10 md:pt-14 ${i === 0 ? "pb-10 md:pb-0 md:pr-10" : "md:pl-10"}`}>
                <div>
                  <p className="label text-muted-foreground">{t.label}</p>
                  <h2 className="display mt-4 text-[length:var(--fs-h3)] md:text-[length:var(--step-4)]">{t.title}</h2>
                  <p className="mt-3 max-w-[42ch] leading-[1.6] text-muted-foreground">{t.body}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-primary">
                  <span className="underline decoration-1 underline-offset-[5px] decoration-current/40 group-hover:decoration-current">{t.cta}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Section>
        <div className="grid items-center gap-12 border-t border-foreground pt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink">
              <Image src="/media/nip.webp" alt="Film running through the nip rollers on the line" fill sizes="(min-width: 1024px) 50vw, 100vw" className="photo-grade object-cover" />
              <div aria-hidden className="photo-tint" />
            </div>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5 lg:col-start-8">
            <h2 className="display text-[length:var(--fs-h2)] leading-[1.05]">The supplier packet.</h2>
            <p className="mt-6 max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.55] text-muted-foreground">
              The documents a quality team asks a new film supplier for, in one place, addressed to your company.
            </p>
            <Link href={pages.supplierPacket.href} className="mt-8 inline-flex items-center gap-2 font-medium text-primary">
              <span className="link-underline">See what&apos;s inside</span>
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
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

      <CtaBand title="Done with the tools? Send us what you have." body="Half a spec is fine. A person replies within one business day." />
    </>
  );
}
