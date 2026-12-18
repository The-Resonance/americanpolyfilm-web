import type { Metadata } from "next";
import { crumbs, pages, primaryCta } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Section, SectionHeading } from "@/components/blocks/section";
import { RunLength } from "@/components/blocks/run-length";
import { Steps } from "@/components/blocks/steps";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { PageIntro } from "@/components/blocks/page-intro";
import { Reveal } from "@/components/site/reveal";
import { Confirm } from "@/components/wireframe/confirm";

export const metadata: Metadata = { title: "Minimum order for blown TPU film", description: pages.minimum.question };

export default function MinimumPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.minimum.question}
        title={
          <>
            About <span className="whitespace-nowrap text-primary">1,500 to 2,000 lb</span> for a standard run.
          </>
        }
        lede={<>Every run is made to order for your project, and each one has setup costs whatever its size. The minimum keeps a run worth making. If you need less, start with a sample and ask.<Confirm q={1} /></>}
      >
        <ActionLink href={primaryCta.href} size="lg">{primaryCta.label}</ActionLink>
        <TextLink href={pages.sizeFirst.href}>Size your first order</TextLink>
      </PageIntro>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-5" title="Why there's a minimum." />
          <Reveal className="space-y-5 text-[1.0625rem] leading-[1.7] text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>We make TPU film to order, so every order is its own production run.</p>
            <p>
              A blown film line takes time and resin to start. The film has to settle at the right thickness and width before it&apos;s good enough to ship. That setup
              costs about the same for a short run as for a long one, so below a certain size, a run doesn&apos;t pay for itself.
            </p>
            <p className="text-foreground">Your quote states the minimum for your thickness, width and grade, so you know where you stand before you commit.</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading title="What the minimum means at your thickness." intro="A minimum set by weight covers very different amounts of film depending on thickness. Thin film goes a lot further than thick film. For example, 1,500 lb of 3 mil film, 54 inches wide, is about 5,900 yards. That's more than three miles of film." />
        <div className="mt-12">
          <RunLength />
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading title="If you need less than the minimum." intro="Prototyping, testing an idea or running a lab study? You may not need a production run yet." />
        <Steps
          className="mt-14"
          steps={[
            { title: "Start with a sample", body: "In-stock film ships within two business days, before you commit or place an order. You get about two square yards. Ask what we have on hand that's close to your spec." },
            { title: "Size the run for the year", body: <>If you&apos;ll use more film over the year, one run may cover several builds. Ask how long the film keeps in storage before you plan on that.<Confirm q={15} /></> },
            { title: "Tell us the quantity you actually need", body: "Put your real first order on the form, even if it's under the minimum, and tell us what it's for. A pilot and a slow ramp up call for different plans." },
          ]}
        />
      </Section>

      <CtaBand title="Put your real quantity on the form." secondary={{ label: "Size your first order", href: pages.sizeFirst.href }} />
      <Related keys={["sizeFirst", "pricing", "leadTime"]} />
    </>
  );
}
