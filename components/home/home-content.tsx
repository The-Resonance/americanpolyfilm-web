import { Confirm } from "@/components/wireframe/confirm";
import Image from "next/image";
import Link from "next/link";
import { pages } from "@/lib/site";
import { HomeHero } from "@/components/blocks/home-hero";
import { Section, SectionHeading } from "@/components/blocks/section";
import { IndustryList } from "@/components/variants/industry-list";
import { GradeCards } from "@/components/variants/grade-cards";
import { SpecForm } from "@/components/blocks/spec-form";
import { FitCheck } from "@/components/blocks/fit-check";
import { TextLink } from "@/components/site/action-link";
import { QuestionList } from "@/components/blocks/question-list";
import { Reveal } from "@/components/site/reveal";




const faqs = [
  { q: "What's the minimum order?", a: "A standard production run starts around 1,500 to 2,000 lb. Your quote states the exact minimum for your spec. Sample rolls are available too.", href: pages.howToOrder.href },
  { q: "What's the smallest order you'll take?", a: <>We&apos;re confirming the smallest order size with the team. Send what you need and we&apos;ll tell you straight away.<Confirm q={1} /></>, href: pages.howToOrder.href },
  { q: "How fast do samples ship?", a: "In-stock film ships within two business days. You get about two square yards, enough to run through your own process.", href: pages.howToOrder.href },
  { q: "What hardness do you make?", a: "70 Shore\u00a0A to 95 Shore\u00a0A.", href: pages.films.href },
  { q: "How wide can the film be?", a: "Blown film runs up to about 100 inches wide on our lines. Flat die film runs up to 30 inches. Under 6 inches, a trusted partner slits it down for you.", href: pages.films.href },
];


const steps = [
  { title: "Start your project", body: "What the film is for, then thickness, width and how much, if you know them. Gaps are fine." },
  { title: "Test a sample, then get a quote", body: "Test the sample on your own line first. The quote states the minimum, the price and the lead time." },
  { title: "We extrude it to order", body: "On our lines in Branford, with the same people on it from the quote to the last roll." },
];

/**
 * The home page body. The main home passes nothing; the video version
 * (/home-video, John's ask on Dec 23) passes a slot for the hero loop and
 * one for the story video, from the January shoot plan.
 */
export function HomeContent({ heroMedia, story }: { heroMedia?: React.ReactNode; story?: React.ReactNode }) {
  return (
    <>
      <HomeHero media={heroMedia} />
      {story}


      {/* Honest fit, from the copy doc: the statement across the top, the two lists under it (after Primary Studio) */}
      <Section>
        <Reveal>
          <h2 className="display max-w-[22ch] text-balance text-[length:var(--fs-h2)] leading-[1.04]">
            Let&apos;s be honest about fit. <span className="text-muted-foreground/70">We&apos;d rather tell you now than waste your week.</span>
          </h2>
        </Reveal>
        <div className="mt-12 md:mt-16">
          <FitCheck
            good={["You need TPU film from 70 to 95 Shore\u00a0A", "You want film made to order for your project", "You want a partner who will understand your project"]}
            notFit={["You need PVC or polyethylene film", "You need stocked film off a shelf", "You need adhesive backed or lined film"]}
          />
        </div>
        <p className="mt-10 text-[length:var(--fs-lead)] leading-[1.5]">Either way, you&apos;ll know within a few minutes.</p>
      </Section>

      <IndustryList />

      <GradeCards />

      {/* Proof, as a row of the brand grid: the plant photo and an ice cell */}
      {/* Phones: inset with the page margins and one section gap above, so it doesn't sit glued to the dark band (Israel, Dec 28). Desktop unchanged. */}
      <section className="grid max-lg:section-y max-lg:px-[var(--gutter)] max-lg:pb-0 lg:grid-cols-3">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink lg:col-span-2 lg:aspect-auto lg:min-h-[36rem]">
          <Image src="/media/rolls-crop.webp" alt="Rolls of finished TPU film on the floor in Branford" fill sizes="(min-width: 1024px) 66vw, 100vw" className="photo-grade object-cover" />
          <div aria-hidden className="photo-tint" />
        </div>
        <div className="flex flex-col justify-between bg-ice p-6 text-ink md:p-10">
          <p className="display max-w-[20ch] text-[length:var(--fs-h2)] leading-[1.04]">Our whole team is committed to your&nbsp;success.</p>
          <div className="mt-12">
            <div className="border-t border-ink/15 pt-8">
              <p className="text-[0.9375rem] leading-[1.5] text-ink/70">ISO 9001:2015 certified since 2007.<Confirm q={3} /></p>
            </div>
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
              <SectionHeading size="lg" title="Start your project with a sample, then a quote. In days." intro="Don't have a full spec yet? That's normal. Tell us what the film has to do and what it has to survive. We'll recommend a film, a thickness and a hardness, then send samples you can test yourself." />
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

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading title="Questions buyers ask first." />
            <TextLink href={pages.faq.href} className="mt-8">
              All questions
            </TextLink>
          </div>
          <div className="lg:col-span-8">
            <QuestionList
              items={faqs.map((f) => ({
                q: f.q,
                a: (
                  <>
                    {f.a}{" "}
                    <Link href={f.href} className="text-primary underline decoration-1 underline-offset-4">
                      More
                    </Link>
                  </>
                ),
              }))}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
