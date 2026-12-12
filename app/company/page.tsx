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

export default function CompanyPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.company.question}
        title="A family owned film maker that still answers the phone."
        lede="American Polyfilm was started in 1998 by someone in the industry who needed a supplier that would actually help. That's still the whole idea."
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

      <Section tone="blue">
        <p className="label text-brand-foreground/85">&ldquo;The new guys&rdquo;</p>
        <Statement className="mt-6">
          Some industry veterans still call us the new guys. We&apos;ve been at this since 1998, so we&apos;ll take it as a compliment.
        </Statement>
      </Section>

      <section className="grid md:grid-cols-12">
        <div className="relative min-h-[420px] md:col-span-7">
          <Image src="/media/warehouse.webp" alt="Finished film staged in the Branford warehouse" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
        </div>
        <div className="on-ink grain flex flex-col justify-end bg-ink bleed-r py-16 text-ink-foreground md:col-span-5 md:py-24">
          <p className="label text-ink-muted">Where we are</p>
          <address className="mt-6 not-italic">
            <span className="display block text-[length:var(--step-4)]">15 Baldwin Drive</span>
            <span className="mt-2 block text-[length:var(--step-1)] text-ink-muted">Branford, Connecticut 06405</span>
          </address>
          <p className="mt-8 max-w-[40ch] leading-[1.6] text-ink-muted">Every roll we sell is extruded here, on our own lines.</p>
        </div>
      </section>

      <CtaBand title="Get in touch." body="Call and a person picks up. Or send what you have and we'll reply within one business day." action="Send your spec" secondary={{ label: "Contact", href: pages.contact.href }} />
      <Related keys={["customers", "quality", "contact"]} />
    </>
  );
}
