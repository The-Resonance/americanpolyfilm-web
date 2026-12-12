import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { crumbs, pages, type PageKey } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = {
  title: "Resources for TPU film buyers",
  description: "Free tools and guides for engineers and buyers specifying TPU film: a film finder, a pilot run planner, the spec checklist and a supplier packet.",
};

const guides: PageKey[] = ["tpuVsOther", "secondSource", "glossary", "faq"];

export default function ResourcesPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.resources.question}
        title="Tools and guides to finish your spec."
        lede="Built from the questions engineers and buyers ask us before a first order. Use them with or without talking to us."
      />

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-3 md:grid-cols-12 md:grid-rows-[repeat(2,minmax(260px,auto))]">
          <Reveal className="md:col-span-7 md:row-span-2">
            <Link
              href={pages.filmFinder.href}
              className="group on-ink relative flex h-full min-h-[440px] flex-col justify-between overflow-hidden bg-ink p-8 text-ink-foreground md:p-12"
            >
              <Image src="/media/film-light.webp" alt="" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(160deg,rgba(2,14,29,0.9),rgba(2,14,29,0.2)_65%)]" />
              <div className="relative z-10 max-w-[28ch]">
                <h2 className="display text-[length:var(--fs-h1)] leading-[1.02]">Film finder</h2>
                <p className="mt-5 text-[length:var(--fs-lead)] leading-[1.5] text-ink-foreground/85">
                  Five questions about your product. A starting grade, hardness and finish.
                </p>
              </div>
              <span className="relative z-10 inline-flex items-center gap-2 font-medium">
                <span className="link-underline">Start</span>
                <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.05} className="md:col-span-5">
            <Link href={pages.pilotRun.href} className="group flex h-full flex-col justify-between gap-10 bg-card p-8 shadow-[inset_0_0_0_1px_var(--border)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_var(--brand)]">
              <div>
                <h2 className="display text-[length:var(--fs-h3)] md:text-[length:var(--step-3)]">Pilot run planner</h2>
                <p className="mt-3 leading-[1.6] text-muted-foreground">Parts and gauge in. Pounds, square yards and roll length out.</p>
              </div>
              <span className="inline-flex items-center gap-2 font-medium text-primary">
                <span className="link-underline">Plan a pilot</span>
                <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <Link href={pages.checklist.href} className="group flex h-full flex-col justify-between gap-10 bg-ink p-8 text-ink-foreground">
              <div>
                <h2 className="display text-[length:var(--fs-h3)] md:text-[length:var(--step-3)]">The TPU film checklist</h2>
                <p className="mt-3 leading-[1.6] text-ink-muted">Ten things a spec needs, with what each one changes. Print it or work through it here.</p>
              </div>
              <span className="inline-flex items-center gap-2 font-medium">
                <span className="link-underline">Open the checklist</span>
                <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
              </span>
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section tone="card">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink">
              <Image src="/media/gauge.webp" alt="The gauge station checking film thickness on the line" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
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
                <span className="text-[length:var(--fs-lead)] leading-[1.4] text-muted-foreground transition-colors group-hover:text-foreground">{pages[k].question}</span>
                <ArrowRight aria-hidden className="hidden size-5 text-primary transition-transform duration-200 group-hover:translate-x-1 md:block" strokeWidth={1.5} />
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand tone="blue" title="Done with the tools? Send the spec." body="Half a spec is fine. A person replies within one business day." />
    </>
  );
}
