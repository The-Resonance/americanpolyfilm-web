import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "How custom TPU film is priced", description: pages.pricing.question };

const drivers = [
  { k: "Grade", v: "We run polyether, polyester and aliphatic grades, and their resins aren't priced the same. The grade your product needs sets the starting point." },
  { k: "Gauge", v: "Thicker film puts more resin into every square yard. We extrude from 1 to 40 mil." },
  { k: "Width", v: "Blown film runs up to about 100 inches wide, flat die up to 36. Narrower widths are slit by a partner, which adds time and cost." },
  { k: "Run size", v: "Every run takes setup time and resin before the film is on spec, and a longer run spreads that over more pounds." },
  { k: "Additives", v: "Antistatic, flame resistance, UV resistance, antimicrobial, and mold, mildew and fungus resistance. Each one is another ingredient in the compound." },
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
        lede="Every order is extruded to order, so the price comes on your quote, with the minimum and the ship date. If a budget needs a number sooner, ask for a budgetary figure."
      />

      <Section className="pt-0 md:pt-0">
        <SectionHeading title="What moves the price." intro="Settle the ones you can before you ask for a quote, and mark the rest as open." />
        <dl className="mt-12 grid border-t border-foreground md:grid-cols-2">
          {drivers.map((d, i) => (
            <Reveal key={d.k} delay={(i % 2) * 0.05} className="border-b border-border py-8 md:odd:pr-12 md:even:border-l md:even:pl-12">
              <dt className="flex items-baseline gap-4">
                <span className="num font-mono text-[0.9375rem] text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[length:var(--step-2)] font-semibold tracking-[-0.01em]">{d.k}</span>
              </dt>
              <dd className="mt-3 pl-10 leading-[1.65] text-muted-foreground">{d.v}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-12">
          <p className="label text-ink-muted lg:col-span-3">Before the full quote</p>
          <div className="lg:col-span-8">
            <h2 className="display text-[length:var(--step-5)]">Ask for a budgetary figure.</h2>
            <p className="mt-6 max-w-[58ch] text-[1.0625rem] leading-[1.65] text-ink-muted">
              Send the grade, a rough gauge and width, and a yearly volume, and say it&apos;s for a budget. Treat it as a planning number. The quote states the
              price, the minimum and the ship date for your exact spec, and that&apos;s the number to order against.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand title="Get the number for your spec." action="Send your spec" secondary={{ label: "What's the minimum?", href: pages.minimum.href }} />
      <Related keys={["minimum", "sizeFirst", "spec"]} />
    </>
  );
}
