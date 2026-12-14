import type { Metadata } from "next";
import Image from "next/image";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { Statement } from "@/components/blocks/statement";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Company", description: pages.company.question };

const beliefs = [
  { k: "We make film. We don't make resin.", v: "We buy resin from established resin makers and turn it into the film you need. Do that well, charge a fair price, and customers stick around." },
  { k: "Relationships over squeezing.", v: "Many of our customers have been with us for 10 or 20 years. That doesn't happen by accident." },
  { k: "The long game.", v: "We send samples to university labs, knowing most projects won't turn into orders. Today's grad students are tomorrow's engineers." },
];

// Names and roles as John's copy doc gives them. Matt's role is still [CONFIRM], so it stays blank.
const people = [
  { name: "Paul", role: "Sales" },
  { name: "John Ehmann", role: "General manager" },
  { name: "Lizzie", role: "Customer service and inside sales" },
  { name: "Matt", role: "" },
];

export default function CompanyPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.company.question}
        title="A family owned film maker that still answers the phone."
        lede="We've been making TPU film for about 30 years. American Polyfilm was started by someone in the industry who needed a supplier that would actually help. That's still the whole idea."
        media={{ src: "/media/winder-2.webp", alt: "Winders taking up finished film on the Branford plant floor", priority: true }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" title="How we think about it." />
          <ol className="lg:col-span-8">
            {beliefs.map((b, i) => (
              <Reveal as="li" key={b.k} delay={i * 0.05} className="grid gap-4 border-t border-foreground py-10 md:grid-cols-[4rem_1fr]">
                <span className="num font-mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-[length:var(--step-3)]">{b.k}</h3>
                  <p className="mt-4 max-w-[58ch] text-[1.0625rem] leading-[1.65] text-muted-foreground">{b.v}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* One large sentence, after the agency about pattern (A1: Article): label left, statement right */}
      <Section>
        <div className="grid gap-8 border-t border-foreground pt-10 lg:grid-cols-12">
          <p className="label text-muted-foreground lg:col-span-4">&ldquo;The new guys&rdquo;</p>
          <Statement className="lg:col-span-8">
            Some industry veterans still call us the new guys. We&apos;ve been at this for three decades, so we&apos;ll take it as a compliment.
          </Statement>
        </div>
      </Section>

      {/* A row of the brand grid: the warehouse photo and an ice cell */}
      {/* The people: portrait on top, name and role below. A swipe row on phones, four across on desktop. */}
      <Section>
        <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">The people</h2>
        <ul className="-mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {people.map((p) => (
            <li key={p.name} className="group w-[72%] shrink-0 snap-start sm:w-[44%] md:w-auto">
              <div data-wf-graphic={`Portrait: ${p.name}`} className="relative aspect-[4/5] overflow-hidden bg-muted transition-transform duration-500 ease-out group-hover:scale-[1.01]" />
              <p className="mt-4 text-[1.125rem] leading-snug">{p.name}</p>
              {p.role ? <p className="mt-1 text-[0.9375rem] text-muted-foreground">{p.role}</p> : null}
            </li>
          ))}
        </ul>
      </Section>

      <section className="grid lg:grid-cols-3">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink lg:col-span-2 lg:aspect-auto lg:min-h-[32rem]">
          <Image src="/media/warehouse.webp" alt="Finished film staged in the Branford warehouse" fill sizes="(min-width: 1024px) 66vw, 100vw" className="photo-grade object-cover" />
          <div aria-hidden className="photo-tint" />
        </div>
        <div className="flex flex-col justify-between bg-ice p-6 text-ink md:p-10">
          <p className="label text-ink/60">Where we are</p>
          <div className="mt-16">
            <address className="not-italic">
              <span className="display block text-[length:var(--step-4)]">15 Baldwin Drive</span>
              <span className="mt-2 block text-[length:var(--fs-lead)] text-ink/70">Branford, Connecticut 06405</span>
            </address>
            <p className="mt-8 max-w-[34ch] leading-[1.6] text-ink/70">Every roll we sell is extruded here, on our own lines.</p>
          </div>
        </div>
      </section>

      <CtaBand title="Get in touch." body="Call and a person picks up. Or send what you have and we'll reply within one business day." secondary={{ label: "Contact", href: pages.contact.href }} />
      <Related keys={["customers", "quality", "contact"]} />
    </>
  );
}
