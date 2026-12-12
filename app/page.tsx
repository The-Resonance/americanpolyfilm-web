import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplet, FlaskConical, Sun } from "lucide-react";
import { contact, pages, primaryCta } from "@/lib/site";
import { HomeHero } from "@/components/blocks/home-hero";
import { Section, SectionHeading } from "@/components/blocks/section";
import { IndustryMosaic } from "@/components/blocks/industry-mosaic";
import { SpecForm } from "@/components/blocks/spec-form";
import { FitCheck } from "@/components/blocks/fit-check";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { SpecReadout } from "@/components/elements/spec-readout";
import { ScrollFX } from "@/components/motion/scroll-fx";

const grades = [
  { icon: Sun, mark: "UV", name: "Aliphatic", survives: "Sunlight", line: "UV stable and optically clear. It doesn't yellow or degrade under UV light." },
  { icon: Droplet, mark: "H₂O", name: "Polyether", survives: "Moisture and cold", line: "Resists hydrolysis and stays flexible at low temperatures. It welds easily." },
  { icon: FlaskConical, mark: "Chem.", name: "Polyester", survives: "Fuels, solvents, wear", line: "High tear and puncture resistance, and it stands up to fuels and solvents." },
];

const answers = [
  {
    problem: "The minimum is sized for someone else's line.",
    answer: "Your run size.",
    body: "Production runs start around 1,500 to 2,000 lb. That fits a development program and a product that's still growing.",
  },
  {
    problem: "The date moves after you've committed.",
    answer: "A date you can plan around.",
    body: "Every quote carries a ship date for that order. If it moves, we tell you early, not on the day it was due.",
  },
  {
    problem: "Nobody picks up the phone.",
    answer: "People who answer.",
    body: "A person replies within one business day, and the people who quote your film stay on it through production.",
  },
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

const tools = [
  { k: "filmFinder" as const, title: "Find your film in five questions.", cta: "Start the film finder", img: "/media/film-ribbon.webp" },
  { k: "supplierPacket" as const, title: "The supplier packet, for your quality team.", cta: "Get the packet", img: "/media/film-deep.webp" },
  { k: "pilotRun" as const, title: "How much film your pilot run needs.", cta: "Plan a pilot", img: "/media/film-light.webp" },
];

export default function HomePage() {
  return (
    <ScrollFX>
      <HomeHero />

      <Section bg="#ffffff" className="bg-white">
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

      {/* The three grades, as a spec table rather than three cards */}
      <section data-bg="#020e1d" className="on-ink relative overflow-hidden bg-ink text-ink-foreground">
        <Image src="/media/film-navy.webp" alt="" fill sizes="100vw" className="object-cover opacity-70" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0.6),rgba(2,14,29,0.92))]" />
        <div className="shell relative py-24 md:py-36">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <h2 data-fx="words" className="display text-[length:var(--fs-h2)] leading-[1.02]">Three grades. Pick by what the product has to survive.</h2>
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-4 lg:col-start-9">
              <p className="leading-[1.6] text-ink-foreground/80">Every grade runs from 70 to 95 Shore A, 1 to 40 mil, clear, frosted or matte.</p>
            </Reveal>
          </div>
          <div className="mt-16 border-t border-ink-foreground/25">
            {grades.map((g, i) => (
              <Reveal key={g.name} delay={i * 0.05}>
                <Link
                  href={pages.filmFinder.href}
                  data-fx="wipe"
                  className="group grid items-center gap-4 border-b border-ink-foreground/25 py-8 transition-colors hover:bg-white/[0.04] md:grid-cols-12 md:gap-8 md:py-10"
                >
                  <span className="flex items-center gap-3 font-mono text-[0.75rem] uppercase tracking-[0.04em] text-film md:col-span-2">
                    <g.icon aria-hidden className="size-5" strokeWidth={1.25} />
                    {g.mark}
                  </span>
                  <span className="display text-[length:var(--fs-h2)] leading-none md:col-span-3">{g.name}</span>
                  <span className="font-mono text-[0.8125rem] uppercase tracking-[0.04em] text-ink-foreground/70 md:col-span-2">{g.survives}</span>
                  <span className="max-w-[46ch] leading-[1.55] text-ink-foreground/85 md:col-span-4">{g.line}</span>
                  <ArrowRight aria-hidden className="hidden size-5 justify-self-end text-film transition-transform duration-300 group-hover:translate-x-1 md:col-span-1 md:block" strokeWidth={1.25} />
                </Link>
              </Reveal>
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

      {/* Problems, struck through, answered */}
      <section data-bg="#dcecf6" className="bg-ice">
        <div className="shell py-24 md:py-36">
          <Reveal>
            <h2 data-fx="words" className="display max-w-[20ch] text-[length:var(--fs-h2)] leading-[1.02]">A film supplier shouldn&apos;t be the reason a build date slips.</h2>
          </Reveal>
          <ol className="mt-16 grid gap-px bg-ink/15 md:mt-20 md:grid-cols-3">
            {answers.map((a, i) => (
              <Reveal as="li" key={a.answer} delay={i * 0.06} className="bg-ice pb-2 pt-8 md:px-8 md:first:pl-0 md:last:pr-0">
                <p className="font-mono text-[0.8125rem] uppercase leading-[1.5] tracking-[0.03em] text-muted-foreground line-through decoration-1">{a.problem}</p>
                <h3 className="display mt-8 text-[length:clamp(1.75rem,1.3rem+1.4vw,2.5rem)] leading-[1.05]">{a.answer}</h3>
                <p className="mt-4 max-w-[38ch] leading-[1.6] text-muted-foreground">{a.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Proof: the plant, and the line the team says about quality */}
      <Section bg="#ffffff" className="bg-white">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div data-fx="wipe" className="relative aspect-[4/3] overflow-hidden bg-ink">
              <Image data-fx="parallax" src="/media/rolls-crop.webp" alt="Rolls of finished TPU film on the floor in Branford" fill sizes="(min-width: 1024px) 58vw, 100vw" className="photo-grade object-cover" />
              <div aria-hidden className="photo-tint" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="label text-muted-foreground">Making TPU film in Branford since 1998</p>
            <p className="display mt-6 text-[length:var(--fs-h2)] leading-[1.04]">&ldquo;Everybody who works here is in quality.&rdquo;</p>
            <SpecReadout
              tone="paper"
              className="mt-12 border-t border-border pt-8"
              items={[
                { label: "Certified to", value: "ISO 9001:2015" },
                { label: "ISO certified since", value: "2007" },
              ]}
            />
            <TextLink href={pages.quality.href} className="mt-10">
              How we check every run
            </TextLink>
          </Reveal>
        </div>
      </Section>

      {/* Honest fit, from the copy doc */}
      <Section bg="#ffffff" className="bg-white">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="label text-muted-foreground">Let&apos;s be honest about fit</p>
            <h2 data-fx="words" className="display mt-6 max-w-[14ch] text-balance text-[length:var(--fs-h2)] leading-[1.04]">We&apos;d rather tell you now than waste your week.</h2>
            <p className="mt-8 max-w-[34ch] text-pretty leading-[1.6] text-muted-foreground">Either way, you&apos;ll know within a few minutes.</p>
          </Reveal>
          <div className="lg:col-span-8">
            <FitCheck
              good={["You need TPU film on the Shore A scale", "Made to your spec, not picked off a shelf", "In production quantities, or on the way there"]}
              notFit={["You need Shore D film", "You need adhesive backed or lined film", "You need PVC or polyethylene", "You need just a few feet of film"]}
            />
          </div>
        </div>
      </Section>

      <Section tone="card" id="spec" bg="#f3f8fc">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading size="lg" title="Start your project. Get a quote and a sample." intro="Don't have a full spec yet? That's normal. Tell us what the film has to do, what it touches and what it has to survive. We'll recommend a film, a thickness and a hardness, then send samples you can test yourself." />
              <ol className="mt-12 grid gap-8 border-t border-border pt-8">
                {steps.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 0.06} className="grid grid-cols-[3rem_1fr] gap-4">
                    <span className="num font-mono text-[0.8125rem] text-primary">{String(i + 1).padStart(2, "0")}</span>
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

      <Section tone="ink" bg="#020e1d">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading size="lg" muted="text-ink-muted" title="Tools to finish your spec." intro="Free, and built from the questions buyers ask us every week." />
          <TextLink href={pages.resources.href} className="shrink-0">
            All resources
          </TextLink>
        </div>
        <div className="mt-14 grid gap-3 md:grid-cols-3">
          {tools.map((t, i) => (
            <Reveal key={t.k} delay={i * 0.05}>
              <Link href={pages[t.k].href} className="group on-ink relative flex aspect-[4/5] flex-col justify-between overflow-hidden bg-ink p-8 text-ink-foreground md:aspect-[3/4]">
                <Image data-fx="parallax" src={t.img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0.85),rgba(2,14,29,0.15)_55%,rgba(2,14,29,0.6))]" />
                <h3 className="display relative max-w-[16ch] text-[length:clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.08]">{t.title}</h3>
                <span className="relative inline-flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.04em]">
                  {t.cta}
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.25} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="card" bg="#f3f8fc">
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
        <div className="mt-20 flex flex-wrap items-center justify-between gap-8 border-t border-border pt-12">
          <p className="display text-[length:var(--fs-h2)]">Ready when your spec is.</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={contact.phoneHref} className="num text-primary underline decoration-1 underline-offset-4">
              {contact.phone}
            </a>
            <ActionLink href={primaryCta.href} size="lg">
              {primaryCta.label}
            </ActionLink>
          </div>
        </div>
      </Section>
    </ScrollFX>
  );
}
