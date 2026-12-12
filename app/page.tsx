import Image from "next/image";
import Link from "next/link";
import { Droplet, FlaskConical, Sun } from "lucide-react";
import { pages } from "@/lib/site";
import { HomeHero } from "@/components/blocks/home-hero";
import { Section, SectionHeading } from "@/components/blocks/section";
import { IndustryGrid } from "@/components/blocks/industry-grid";
import { OptionTag } from "@/components/variants/option-tag";
import { HeroSplit } from "@/components/variants/hero-split";
import { HeroStatement } from "@/components/variants/hero-statement";
import { IndustryList } from "@/components/variants/industry-list";
import { GradeCards } from "@/components/variants/grade-cards";
import { StepsPanel } from "@/components/variants/steps-panel";
import { SpecForm } from "@/components/blocks/spec-form";
import { FitCheck } from "@/components/blocks/fit-check";
import { FilmStack } from "@/components/blocks/film-stack";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { SpecReadout } from "@/components/elements/spec-readout";

const grades = [
  { icon: Sun, name: "Aliphatic", plain: "Stays clear and never yellows", survives: "Sunlight", uses: "Outdoor use and clear applications", swatch: "linear-gradient(135deg, rgba(220,236,246,0.30), rgba(220,236,246,0.08))" },
  { icon: Droplet, name: "Polyether", plain: "Softer, stretchier, holds up to moisture", survives: "Moisture and cold", uses: "Skin contact products, textiles, products that get wet", swatch: "linear-gradient(135deg, rgba(220,236,246,0.62), rgba(159,176,195,0.42))" },
  { icon: FlaskConical, name: "Polyester", plain: "Tough and economical", survives: "Fuels, solvents, wear", uses: "High volume single use medical, industrial, inflatables that hold helium", swatch: "linear-gradient(135deg, rgba(99,196,244,0.45), rgba(0,119,255,0.28))" },
];


const steps = [
  { title: "Start your project", body: "What it goes into, then thickness, width and how much, if you know them. Gaps are fine." },
  { title: "Get a quote and a sample", body: "The quote states the minimum, the price and the ship date. Test the sample on your own line first." },
  { title: "We extrude it to order", body: "On our lines in Branford, with the same people on it from the quote to the last roll." },
];

const faqs = [
  { q: "What's the minimum order?", a: "A standard production run starts around 1,500 to 2,000 lb. Your quote states the exact minimum for your spec.", href: pages.minimum.href },
  { q: "How fast do samples ship?", a: "In stock film ships within two business days. You get about two square yards, enough to run through your own process.", href: pages.firstOrder.href },
  { q: "What hardness do you make?", a: "70 to 95 on the Shore A scale. Past that the scale switches to Shore D, and we don't make Shore D film.", href: pages.films.href },
  { q: "How wide can the film be?", a: "Blown film runs up to about 100 inches wide on our lines. Under 6 inches, a slitting partner cuts it for you.", href: pages.films.href },
];


export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Comparison options: each alternative sits right under the section it could replace */}
      <OptionTag option="B" of="Hero" after="Digital Metal" />
      <HeroSplit />
      <OptionTag option="C" of="Hero" after="Vast" />
      <HeroStatement />
      <OptionTag option="A" of="Industries (current)" after="the Melt Strength brand grid" />

      <IndustryGrid />
      <OptionTag option="B" of="Industries" after="Radian" />
      <IndustryList />

      <FilmStack />

      {/* The three grades as a selection table (after Formlabs): swatch, grade, what it survives, what it is used for */}
      <section className="on-ink relative border-t border-white/10 bg-ink text-ink-foreground">
        {/* The vertical band from the brand slide */}
        <p aria-hidden className="absolute inset-y-0 right-0 hidden w-12 bg-brand xl:block">
          <span className="absolute left-1/2 top-10 -translate-x-1/2 font-mono text-[0.8125rem] uppercase tracking-[0.12em] text-white [writing-mode:vertical-rl]">American Polyfilm</span>
        </p>
        <div className="shell py-24 md:py-36 xl:pr-[calc(var(--gutter)+3rem)]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <h2 className="display text-balance text-[length:var(--fs-h2)] leading-[1.04]">
                Three grades. <span className="text-white/45">Pick by what the product has to survive.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-4">
              <p className="text-pretty leading-[1.6] text-ink-foreground/75">Every grade runs from 70 to 95 Shore A and 1 to 40 mil. Not sure? We send more than one so you can test side by side.</p>
            </Reveal>
          </div>

          <div className="mt-16 border border-white/15" role="table" aria-label="TPU film grades">
            <div role="row" className="hidden grid-cols-12 gap-8 border-b border-white/15 px-6 py-4 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-white/50 md:grid">
              <span role="columnheader" className="col-span-4">Grade</span>
              <span role="columnheader" className="col-span-3">Survives</span>
              <span role="columnheader" className="col-span-4">Often used for</span>
              <span role="columnheader" className="col-span-1 text-right">Sample</span>
            </div>
            {grades.map((g) => (
              <Link
                key={g.name}
                role="row"
                href={pages.spec.href}
                className="group grid grid-cols-[3.5rem_1fr] items-center gap-x-5 gap-y-3 border-b border-white/15 px-5 py-6 transition-colors last:border-b-0 hover:bg-white/[0.04] focus-visible:bg-white/[0.06] focus-visible:outline-none md:grid-cols-12 md:gap-8 md:px-6 md:py-7"
              >
                <span role="cell" className="row-span-2 flex items-center gap-5 md:col-span-4 md:row-span-1">
                  <span aria-hidden className="relative block size-14 shrink-0 overflow-hidden shadow-[0_0_0_1px_rgba(220,236,246,0.35)]" style={{ background: g.swatch }}>
                    <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent_35%,rgba(255,255,255,0.5)_48%,transparent_60%)] opacity-70 transition-transform duration-700 group-hover:translate-x-3" />
                  </span>
                  <span className="hidden md:block">
                    <span className="display block text-[length:var(--step-3)] leading-none">{g.name}</span>
                    <span className="mt-2 block text-[0.875rem] text-white/60">{g.plain}</span>
                  </span>
                </span>
                <span role="cell" className="md:hidden">
                  <span className="display block text-[length:var(--step-3)] leading-none">{g.name}</span>
                  <span className="mt-1 block text-[0.875rem] text-white/60">{g.plain}</span>
                </span>
                <span role="cell" className="col-start-2 flex items-center gap-2.5 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-film md:col-span-3 md:col-start-auto">
                  <g.icon aria-hidden className="size-4" strokeWidth={1.25} />
                  {g.survives}
                </span>
                <span role="cell" className="col-span-2 text-pretty leading-[1.55] text-white/80 md:col-span-4">{g.uses}</span>
                <span role="cell" className="col-span-2 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-white/60 transition-colors group-hover:text-white md:col-span-1 md:text-right">Request</span>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
            <ActionLink href={pages.filmFinder.href} tone="light">
              Find your grade
            </ActionLink>
            <TextLink href={pages.films.href} className="text-white">
              Compare every film we make
            </TextLink>
          </div>
        </div>
      </section>

      <OptionTag option="B" of="Three grades" after="Infinite Machine" />
      <GradeCards />

      {/* Honest fit, from the copy doc */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="display text-balance text-[length:var(--fs-h2)] leading-[1.04]">
              We&apos;d rather tell you now than waste your week. <span className="text-muted-foreground/70">Either way, you&apos;ll know in a few minutes.</span>
            </h2>
          </Reveal>
          <div className="lg:col-span-8">
            <FitCheck
              good={["You need TPU film on the Shore A scale", "Made to your spec, not picked off a shelf", "In production quantities, or on the way there"]}
              notFit={["You need Shore D film", "You need adhesive backed or lined film", "You need PVC or polyethylene", "You need just a few feet of film"]}
            />
          </div>
        </div>
      </Section>

      {/* Proof, as a row of the brand grid: the plant photo and an ice cell */}
      <section className="grid lg:grid-cols-3">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink lg:col-span-2 lg:aspect-auto lg:min-h-[36rem]">
          <Image src="/media/rolls-crop.webp" alt="Rolls of finished TPU film on the floor in Branford" fill sizes="(min-width: 1024px) 66vw, 100vw" className="photo-grade object-cover" />
          <div aria-hidden className="photo-tint" />
        </div>
        <div className="flex flex-col justify-between bg-ice p-6 text-ink md:p-10">
          <p className="display max-w-[14ch] text-[length:var(--fs-h2)] leading-[1.04]">Everybody who works here is in quality.</p>
          <div className="mt-12">
            <SpecReadout
              tone="paper"
              className="border-t border-ink/15 pt-8"
              items={[
                { label: "Certified to", value: "ISO 9001:2015" },
                { label: "ISO certified since", value: "2007" },
              ]}
            />
            <TextLink href={pages.quality.href} className="mt-10">
              How we check every run
            </TextLink>
          </div>
        </div>
      </section>

      <Section id="spec">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading size="lg" title="Start your project. Get a quote and a sample." intro="Don't have a full spec yet? That's normal. Tell us what the film has to do, what it touches and what it has to survive. We'll recommend a film, a thickness and a hardness, then send samples you can test yourself." />
              <ol className="mt-12 grid gap-8 border-t border-border pt-8">
                {steps.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 0.06} className="grid grid-cols-[3rem_1fr] gap-4">
                    <span className="num font-mono text-[0.875rem] text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-[length:var(--fs-h3)] tracking-[-0.015em]">{s.title}</h3>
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
      <OptionTag option="B" of="How it works" after="Digital Metal" />
      <StepsPanel />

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
              <Reveal key={f.q} delay={(i % 2) * 0.05} className="border-t border-border pt-6">
                <dt className="text-[length:var(--fs-h3)] tracking-[-0.015em]">{f.q}</dt>
                <dd className="mt-3 leading-[1.6] text-muted-foreground">
                  {f.a}{" "}
                  <Link href={f.href} className="text-primary underline decoration-1 underline-offset-4">
                    More
                  </Link>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Section>
    </>
  );
}
