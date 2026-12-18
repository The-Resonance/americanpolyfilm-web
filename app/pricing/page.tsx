import type { Metadata } from "next";
import { crumbs, pages, primaryCta } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "How custom TPU film is priced", description: pages.pricing.question };

const drivers: { k: string; v: React.ReactNode }[] = [
  { k: "Grade", v: <>We run polyether, polyester and aliphatic TPU, and their resins aren&apos;t priced the same. The grade your product needs sets the starting point. <TextLink href={pages.filmFinder.href}>Not sure which grade? Try the film finder.</TextLink></> },
  { k: "Thickness", v: "Thicker film puts more resin into every square yard. We extrude from 1 to 40 mil. (A mil is a thousandth of an inch, about 25 microns.)" },
  { k: "Width", v: "Blown film runs up to about 100 inches wide, flat die film up to 36. Widths under 6 inches are slit by a partner, which adds time and cost." },
  { k: "Run size", v: "Every run uses setup time and resin before the film is on spec. A longer run spreads that setup over more pounds." },
  { k: "Additives", v: "Antistatic, flame resistance, UV resistance, antimicrobial, and mold, mildew and fungus resistance. Each one is another ingredient mixed into the film." },
  { k: "Color", v: "We match color to a sample you send. Clear film needs no color match." },
  { k: "Documents", v: "A TDS, an SDS and compliance letters are available for every grade. If your quality team needs more, put it on your spec so the quote covers it." },
  { k: "Packaging and freight", v: "You pay packaging, freight and customs, and you can name your own shipping agent. Heat treated wood crates for export carry an extra fee." },
];

export default function PricingPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.pricing.question}
        title="How custom TPU film is priced."
        lede="Your film is made to order for your project, so your price comes on your quote, along with the minimum and the ship date. If you need a number for a budget sooner, ask for a budgetary figure."
      >
        <ActionLink href={primaryCta.href} size="lg">{primaryCta.label}</ActionLink>
      </PageIntro>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-5" title="Why there's no price list." />
          <Reveal className="text-[1.0625rem] leading-[1.7] text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>We don&apos;t sell film off a shelf. Every run is made for one customer&apos;s spec, so two orders that look alike on paper can cost different amounts. The quickest way to an accurate number is to tell us what the film has to do.</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading title="What moves the price." intro="The more of these you know ahead of time, the closer our quote can be. Don't know some of them yet? That's normal. We'll help you work them out." />
        <dl className="mt-12 grid border-t border-foreground md:grid-cols-2">
          {drivers.map((d, i) => (
            <Reveal key={d.k} delay={(i % 2) * 0.05} className="border-b border-border py-8 md:odd:pr-12 md:even:border-l md:even:pl-12">
              <dt className="flex items-baseline gap-4">
                <span className="num font-mono text-[0.875rem] text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[length:var(--fs-h3)] tracking-[-0.01em]">{d.k}</span>
              </dt>
              <dd className="mt-3 pl-10 leading-[1.65] text-muted-foreground">{d.v}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <CtaBand
        action={null}
        title="Need a number for a budget?"
        body="Send the grade, a rough thickness and width, and how much film you expect to use in a year, and tell us it's for a budget. We'll send a budgetary figure to plan with, whether it's for a product launch, a business plan or a grant proposal. Your quote states the exact price, minimum and ship date for your spec, and that's the number to order against."
      />

      <CtaBand title="Get the number for your spec." secondary={{ label: "What's the minimum?", href: pages.minimum.href }} />
      <Related keys={["minimum", "sizeFirst", "spec"]} />
    </>
  );
}
