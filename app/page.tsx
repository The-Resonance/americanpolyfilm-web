import Image from "next/image";
import { facts, pages, primaryCta } from "@/lib/site";
import { HomeHero } from "@/components/blocks/home-hero";
import { Section, SectionHeading } from "@/components/blocks/section";
import { SpecStrip } from "@/components/blocks/spec-strip";
import { IndustryMosaic } from "@/components/blocks/industry-mosaic";
import { FitCheck } from "@/components/blocks/fit-check";
import { Steps } from "@/components/blocks/steps";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";

const proof = [
  {
    k: "Samples in days, not months.",
    body: "In stock film ships within two business days, or overnight if you send a FedEx account number. You get about two square yards to work with, not a postage stamp swatch.",
  },
  {
    k: "Production runs that make sense.",
    body: "Standard runs start around 1,500 to 2,000 lb. Sized for development programs and growing products, not for someone else's production line.",
  },
  {
    k: "Two ways to make film.",
    body: "Blown film up to about 100 inches wide. Flat die film up to 36 inches, with a matte finish and no processing aids.",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="on-ink grain bg-ink text-ink-foreground">
        <div className="shell pb-6 pt-14">
          <SpecStrip
            specs={[
              { label: "Thickness", ...facts.thickness },
              { label: "Width", ...facts.widthBlown },
              { label: "Standard run", ...facts.minimum },
              { label: "Samples", ...facts.samples },
              { label: "Hardness", ...facts.hardness },
            ]}
          />
        </div>
      </section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                size="lg"
                title="Built for the run size you actually have."
                intro="Development programs change their minds. We make film to order so they can."
              />
              <Reveal delay={0.1} className="relative mt-12 hidden aspect-[4/5] overflow-hidden bg-muted lg:block">
                <Image src="/media/warehouse.webp" alt="Rolls of film staged in the Branford warehouse" fill sizes="40vw" className="object-cover" />
              </Reveal>
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {proof.map((p, i) => (
              <Reveal as="li" key={p.k} delay={i * 0.06} className="border-t border-foreground py-10 first:pt-8 lg:py-14">
                <span className="num font-mono text-[0.9375rem] text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-5 text-[length:var(--step-4)]">{p.k}</h3>
                <p className="measure mt-5 text-[1.0625rem] leading-[1.65] text-muted-foreground">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="blue">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <h2 className="display text-[length:var(--step-6)]">Don&apos;t have a full spec yet? That&apos;s normal.</h2>
            <p className="measure mt-8 text-[length:var(--step-1)] leading-[1.5] text-brand-foreground/90">
              Most people who reach out don&apos;t. They have a product, and a material that didn&apos;t work. We&apos;ll recommend a film, a thickness and a
              hardness, then send samples so you can test them yourself.
            </p>
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="label text-brand-foreground/85">Tell us three things</p>
            <ol className="mt-6">
              {["What the film has to do", "What it touches", "What it has to survive"].map((t, i) => (
                <Reveal as="li" key={t} delay={i * 0.06} className="flex items-baseline gap-6 border-t border-brand-foreground/30 py-5">
                  <span className="num font-mono text-brand-foreground/80">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[length:var(--step-3)]">{t}</span>
                </Reveal>
              ))}
            </ol>
            <div className="mt-10">
              <ActionLink href={primaryCta.href} tone="ink" size="lg">
                Describe your application
              </ActionLink>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading size="lg" title="Where our film ends up." intro="Most of it goes into single use medical products. The rest ends up in jackets, inflatables, industrial parts and university labs." />
          <TextLink href={pages.industries.href} className="shrink-0">
            All industries
          </TextLink>
        </div>
        <div className="mt-14">
          <IndustryMosaic />
        </div>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" title="Let's be honest about fit." intro="We'd rather tell you now than waste your week. Either way, you'll know within a few minutes." />
          <div className="lg:col-span-8">
            <FitCheck
              good={[
                "You need TPU film on the Shore A scale, made to spec.",
                "You're in production quantities, or on the way there.",
                "You want samples this week, and a person when you call.",
              ]}
              notFit={["Shore D film", "Adhesive backed or lined film", "PVC or polyethylene", "Just a few feet of film"]}
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading title="How it works." />
        <Steps
          className="mt-14"
          steps={[
            { title: "Send your spec", body: "What it goes into, the grade if you know it, thickness, width and how much. Attach a drawing if you have one.", note: "A person replies in one business day" },
            { title: "Get a quote, and a sample", body: "With the minimum, the price and a ship date. Test the sample on your own equipment before you commit.", note: "In stock samples ship in two days" },
            { title: "We extrude it to order", body: "On our lines in Branford, and the same people stay on it through production.", note: "We tell you early if a date moves" },
          ]}
        />
        <div className="mt-16 grid gap-8 border-t border-border pt-12 lg:grid-cols-12">
          <p className="label text-muted-foreground lg:col-span-3">The short answer</p>
          <p className="measure text-[length:var(--step-1)] leading-[1.55] lg:col-span-9">
            American Polyfilm, in Branford, Connecticut, extrudes TPU film to order on the Shore A scale: blown film up to about 100 inches wide and matte flat
            die film up to 36 inches. Standard runs start around 1,500 to 2,000 lb, in stock samples ship within two business days, and when you call, a person
            who knows the film picks up.
          </p>
        </div>
      </Section>
    </>
  );
}
