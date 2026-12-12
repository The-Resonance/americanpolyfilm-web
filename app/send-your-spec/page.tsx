import type { Metadata } from "next";
import { contact, crumbs, pages } from "@/lib/site";
import { SpecForm } from "@/components/blocks/spec-form";
import { Section, SectionHeading } from "@/components/blocks/section";
import { Timeline } from "@/components/blocks/steps";
import { Related } from "@/components/blocks/related";
import { TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import Link from "next/link";

export const metadata: Metadata = { title: "Send your spec for a quote", description: pages.spec.question };

export default function SpecPage() {
  return (
    <>
      <section>
        <div className="shell grid gap-12 pb-20 pt-10 md:pt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <nav aria-label="Breadcrumb" className="text-[0.8125rem] text-muted-foreground">
                {crumbs().map((c) => (
                  <Link key={c.href} href={c.href} className="hover:underline">
                    {c.label}
                  </Link>
                ))}
              </nav>
              <Reveal>
                <p className="mt-10 flex items-baseline gap-3 font-mono text-[0.9375rem] leading-snug text-muted-foreground md:mt-16">
                  <span aria-hidden className="label shrink-0 bg-ink px-1.5 py-0.5 text-ink-foreground">
                    Q
                  </span>
                  <span>{pages.spec.question}</span>
                </p>
                <h1 className="display mt-8 text-[length:var(--step-6)]">Send your spec for a quote.</h1>
                <p className="mt-7 text-[length:var(--step-1)] leading-[1.5] text-muted-foreground">
                  Only your name and work email are required, so leave blank anything you don&apos;t know yet. Your quote states the minimum, the price and the
                  ship date.
                </p>
              </Reveal>
              <Reveal delay={0.08} className="mt-12 border-t border-border pt-8">
                <p className="label text-muted-foreground">What to put in it</p>
                <p className="mt-4 leading-[1.65] text-muted-foreground">
                  What the film goes into matters more than a finished spec. If you know your first order and a yearly estimate, add both. They change how a
                  first run gets sized.
                </p>
                <TextLink href={pages.checklist.href} className="mt-5">
                  Not ready? Get the TPU film checklist
                </TextLink>
              </Reveal>
              <Reveal delay={0.12} className="mt-10 border-t border-border pt-8">
                <p className="label text-muted-foreground">Rather talk?</p>
                <a href={contact.phoneHref} className="num display mt-4 block text-[length:var(--step-3)] hover:text-primary">
                  {contact.phone}
                </a>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-8">
            <SpecForm />
          </div>
        </div>
      </section>

      <Section tone="card">
        <SectionHeading title="What happens after you send it." />
        <div className="mt-12">
          <Timeline
            steps={[
              { title: "A person reads it", body: "A person replies within one business day, at the work email you gave." },
              { title: "Open questions get settled", body: "Blank fields are fine. Tell us how the film is used and processed. Our engineers work with you directly to fine tune how the film performs." },
              { title: "A sample, if you asked for one", body: "In stock film ships within two business days, before you commit or place a PO. About two square yards." },
              { title: "Your quote", body: "It states the minimum, the price and the ship date for your order." },
              { title: "Your PO, when you're ready", body: "When the sample and the quote work for you, send a PO and we extrude your film to order." },
            ]}
          />
        </div>
      </Section>
      <Related keys={["firstOrder", "pricing", "checklist"]} />
    </>
  );
}
