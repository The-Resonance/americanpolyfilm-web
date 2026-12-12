import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contact, pages, primaryCta } from "@/lib/site";
import { HomeHero } from "@/components/blocks/home-hero";
import { Section, SectionHeading } from "@/components/blocks/section";
import { IndustryMosaic } from "@/components/blocks/industry-mosaic";
import { SpecForm } from "@/components/blocks/spec-form";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { WidthRuler } from "@/components/elements/width-ruler";
import { LetterCrop } from "@/components/elements/letter-crop";
import { FilmStack } from "@/components/elements/film-stack";

const ranges = [
  { value: "1 to 40", unit: "mil", note: "Thickness, 25 µm to 1 mm" },
  { value: "100", unit: "in", note: "Widest blown film, about" },
  { value: "1,500", unit: "lb", note: "Where a production run starts" },
  { value: "2", unit: "days", note: "To ship in stock samples" },
];

const problems = [
  {
    problem: "The minimum is sized for someone else's production line.",
    answer: "Your run size",
    body: "Production runs start around 1,500 to 2,000 lb. That fits a development program and a product that's still growing.",
  },
  {
    problem: "The date moves after you've committed.",
    answer: "A date you can plan around",
    body: "Every quote carries a ship date for that order. If it moves, we tell you early, not on the day it was due.",
  },
  {
    problem: "Nobody picks up the phone.",
    answer: "People who answer",
    body: "A person replies within one business day, and the people who quote your film stay on it through production.",
  },
];

const steps = [
  { title: "Send your spec", body: "What it goes into, then thickness, width and how much, if you know them. Gaps are fine." },
  { title: "Get a quote and a sample", body: "The quote states the minimum, the price and the ship date. Test the sample on your own equipment first." },
  { title: "We extrude it to order", body: "On our lines in Branford, with the same people on it from the quote to the last roll." },
];

const faqs = [
  {
    q: "What's the minimum order?",
    a: "A standard production run starts around 1,500 to 2,000 lb. Your quote states the exact minimum for your spec.",
    href: pages.minimum.href,
  },
  {
    q: "How fast do samples ship?",
    a: "In stock film ships within two business days. You get about two square yards, enough to run through your own process.",
    href: pages.firstOrder.href,
  },
  {
    q: "What hardness do you make?",
    a: "70 to 95 on the Shore A scale. Past that the scale switches to Shore D, and we don't make Shore D film.",
    href: pages.films.href,
  },
  {
    q: "How wide can the film be?",
    a: "Blown film runs up to about 100 inches wide on our lines. Under 6 inches, a slitting partner cuts it for you.",
    href: pages.films.href,
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* The range, drawn: one ruler instead of a row of stat cards */}
      <section className="border-y border-border bg-card">
        <div className="shell py-16 md:py-20">
          <WidthRuler />
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
            {ranges.map((r, i) => (
              <Reveal key={r.note} delay={i * 0.05}>
                <dt className="sr-only">{r.note}</dt>
                <dd>
                  <span className="display num block text-[length:var(--fs-h2)] leading-none">
                    {r.value}
                    <span className="ml-2 text-[0.5em] text-muted-foreground">{r.unit}</span>
                  </span>
                  <span className="mt-3 block text-balance text-[0.9375rem] text-muted-foreground">{r.note}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <Section>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading size="lg" title="Where our film ends up." intro="Most of it goes into single use medical products. The rest ends up in jackets, inflatables and industrial parts." />
          <TextLink href={pages.industries.href} className="shrink-0">
            All industries
          </TextLink>
        </div>
        <div className="mt-14">
          <IndustryMosaic />
        </div>
      </Section>

      {/* The short answer: written for the people and the AI agents shortlisting suppliers */}
      <section className="pb-24 md:pb-32">
        <div className="shell">
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <p className="label text-muted-foreground lg:col-span-3 lg:pt-3">The short answer</p>
            <p className="display text-[length:var(--fs-h3)] leading-[1.4] lg:col-span-8 lg:text-[length:clamp(1.5rem,1rem+1vw,2rem)]">
              American Polyfilm makes medical TPU film to order in Branford, Connecticut. Film runs from 1 to 40 mil and up to 100 inches wide, on the
              Shore A scale. Production runs start around 1,500 lb, in stock samples ship in two business days, and a person answers when you call.
            </p>
          </Reveal>
        </div>
      </section>

      <Section tone="blue">
        <Reveal>
          <h2 className="display max-w-[22ch] text-[length:var(--fs-h1)]">A film supplier shouldn&apos;t be the reason a build date slips.</h2>
        </Reveal>
        <ol className="mt-16 grid gap-px bg-brand-foreground/20 md:mt-20">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.answer} delay={i * 0.06} className="grid gap-6 bg-brand py-10 md:grid-cols-12 md:gap-10 md:py-12">
              <p className="text-[length:var(--fs-lead)] leading-[1.45] text-brand-foreground/70 line-through decoration-brand-foreground/50 decoration-1 md:col-span-5">
                {p.problem}
              </p>
              <div className="md:col-span-6 md:col-start-7">
                <h3 className="display text-[length:var(--fs-h2)] leading-[1.05]">{p.answer}</h3>
                <p className="mt-4 max-w-[44ch] text-[1.0625rem] leading-[1.6] text-brand-foreground/90">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Proof: the plant, and the one line the team says about quality */}
      <section className="relative py-24 md:py-32">
        <div className="shell grid items-end gap-12 lg:grid-cols-12">
          <Reveal className="relative lg:col-span-7">
            <div className="cut-64 relative aspect-[4/3] overflow-hidden bg-ink">
              <Image src="/media/winder.webp" alt="Film winding onto cores at the end of the line in Branford" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:-ml-24 lg:mb-16">
            <div className="cut-32 relative bg-card p-8 shadow-[0_32px_64px_-32px_rgba(1,53,239,0.35)] md:p-12">
              <p className="text-[0.9375rem] text-muted-foreground">Making TPU film in Branford since 1998</p>
              <p className="display mt-6 text-[length:var(--fs-h2)] leading-[1.08]">&ldquo;Everybody who works here is in quality.&rdquo;</p>
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8">
                <div>
                  <dt className="text-[0.8125rem] text-muted-foreground">Certified to</dt>
                  <dd className="num mt-1 font-medium">ISO 9001:2015</dd>
                </div>
                <div>
                  <dt className="text-[0.8125rem] text-muted-foreground">ISO certified since</dt>
                  <dd className="num mt-1 font-medium">2007</dd>
                </div>
              </dl>
              <TextLink href={pages.quality.href} className="mt-8">
                How we check every run
              </TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Section tone="card" id="spec">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading size="lg" title="Send a spec. Get a quote and a sample." intro="Half a spec is fine. Most people who reach out have a product and a material that didn't work." />
              <ol className="mt-12 grid gap-8">
                {steps.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 0.06} className="grid grid-cols-[2.5rem_1fr] gap-4">
                    <span aria-hidden className="cut-8 num flex h-8 w-8 items-center justify-center bg-brand font-mono text-[0.8125rem] text-brand-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-[length:var(--fs-h3)] font-semibold tracking-[-0.01em]">{s.title}</h3>
                      <p className="mt-2 max-w-[42ch] leading-[1.6] text-muted-foreground">{s.body}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SpecForm compact />
          </div>
        </div>
      </Section>

      {/* Resources: the lead magnets, as an asymmetric trio */}
      <Section>
        <SectionHeading size="lg" title="Tools to finish your spec." intro="Free, and built from the questions buyers ask us every week." />
        <div className="mt-14 grid gap-3 md:grid-cols-12 md:grid-rows-[repeat(2,minmax(240px,auto))]">
          <Reveal className="md:col-span-7 md:row-span-2">
            <Link href={pages.filmFinder.href} className="group cut-64 on-brand relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden bg-brand p-8 text-brand-foreground md:p-12">
              <div className="relative z-10 max-w-[30ch]">
                <h3 className="display text-[length:var(--fs-h2)] leading-[1.05]">Find your film in five questions.</h3>
                <p className="mt-4 leading-[1.6] text-brand-foreground/85">Grade, finish, hardness and gauge, matched to what your product has to do.</p>
              </div>
              <FilmStack className="pointer-events-none absolute bottom-10 right-10 w-[44%] max-w-[300px]" />
              <span className="relative z-10 inline-flex items-center gap-2 font-medium">
                <span className="link-underline">Start the film finder</span>
                <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.05} className="md:col-span-5">
            <Link href={pages.supplierPacket.href} className="group cut-32 relative flex h-full flex-col justify-between gap-10 overflow-hidden bg-ink p-8 text-ink-foreground">
              <Image src="/media/rolls.webp" alt="" fill sizes="40vw" className="object-cover opacity-30 transition-opacity duration-500 group-hover:opacity-40" />
              <h3 className="display relative text-[length:var(--fs-h3)] leading-[1.2] md:text-[1.75rem]">The supplier packet, for your quality team.</h3>
              <span className="relative inline-flex items-center gap-2 font-medium">
                <span className="link-underline">Get the packet</span>
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <Link href={pages.checklist.href} className="group cut-32 flex h-full flex-col justify-between gap-10 bg-card p-8 shadow-[inset_0_0_0_1px_var(--border)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_var(--brand)]">
              <h3 className="display text-[length:var(--fs-h3)] leading-[1.2] md:text-[1.75rem]">The TPU film checklist. Ten things a spec needs.</h3>
              <span className="inline-flex items-center gap-2 font-medium text-primary">
                <span className="link-underline">Open the checklist</span>
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </span>
            </Link>
          </Reveal>
        </div>
        <TextLink href={pages.resources.href} className="mt-10">
          All resources
        </TextLink>
      </Section>

      <Section tone="card">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <LetterCrop className="aspect-square w-full max-w-[520px]" />
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-6 lg:col-start-7">
            <h2 className="display text-[length:var(--fs-h1)] leading-[1.02]">Family owned since 1998.</h2>
            <p className="mt-8 max-w-[52ch] text-[length:var(--fs-lead)] leading-[1.55] text-muted-foreground">
              The Cassella family started American Polyfilm in Branford, Connecticut, and still runs it. The film is extruded here, and the people who answer
              the phone know how it was made.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <ActionLink href={pages.company.href} tone="quiet">
                Meet the company
              </ActionLink>
              <a href={contact.phoneHref} className="num font-medium text-primary">
                <span className="link-underline">{contact.phone}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading title="Questions buyers ask first." />
            <TextLink href={pages.faq.href} className="mt-8">
              All questions
            </TextLink>
          </div>
          <dl className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-8">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 0.05}>
                <dt className="text-[length:var(--fs-h3)] font-semibold tracking-[-0.01em]">{f.q}</dt>
                <dd className="mt-3 leading-[1.6] text-muted-foreground">
                  {f.a}{" "}
                  <Link href={f.href} className="font-medium text-primary">
                    <span className="link-underline">More</span>
                  </Link>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-8 border-t border-border pt-12">
          <p className="display text-[length:var(--fs-h2)]">Ready when your spec is.</p>
          <ActionLink href={primaryCta.href} size="lg">
            {primaryCta.label}
          </ActionLink>
        </div>
      </Section>
    </>
  );
}
