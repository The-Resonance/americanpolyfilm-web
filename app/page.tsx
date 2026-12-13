import Image from "next/image";
import Link from "next/link";
import { pages } from "@/lib/site";
import { HomeHero } from "@/components/blocks/home-hero";
import { Section, SectionHeading } from "@/components/blocks/section";
import { HeroSplit } from "@/components/variants/hero-split";
import { IndustryList } from "@/components/variants/industry-list";
import { GradeCards } from "@/components/variants/grade-cards";
import { SpecForm } from "@/components/blocks/spec-form";
import { FitCheck } from "@/components/blocks/fit-check";
import { FilmStack } from "@/components/blocks/film-stack";
import { TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { SpecReadout } from "@/components/elements/spec-readout";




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


      <IndustryList />

      <FilmStack />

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

      <HeroSplit />

      <Section id="spec" className="pt-16 md:pt-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="max-w-[40ch] text-[length:var(--fs-lead)] leading-[1.55] text-muted-foreground">
                Don&apos;t have a full spec yet? That&apos;s normal. Tell us what the film has to do, what it touches and what it has to survive. We&apos;ll recommend a film, a thickness and a hardness, then send samples you can test yourself.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SpecForm compact />
          </div>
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
