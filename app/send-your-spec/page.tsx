import type { Metadata } from "next";
import { contact, pages } from "@/lib/site";
import { SpecForm } from "@/components/blocks/spec-form";
import { Section, SectionHeading } from "@/components/blocks/section";
import { Timeline } from "@/components/blocks/steps";
import { Related } from "@/components/blocks/related";
import { TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Send your spec for a quote", description: pages.spec.question };

export default function SpecPage() {
  return (
    <>
      <section>
        <div className="shell grid gap-12 pb-20 pt-10 md:pt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h1 className="display mt-4 text-[length:var(--fs-h1)] md:mt-12">Bring your project to life.</h1>
                <p className="mt-7 text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">
                  Only your name and work email are required, so leave blank anything you don&apos;t know yet. We&apos;ll send the price, the ship date and the
                  minimum.
                </p>
              </Reveal>
              <Reveal delay={0.08} className="mt-12 border-t border-border pt-8">
                <p className="label text-muted-foreground">What to put in it</p>
                <p className="mt-4 leading-[1.65] text-muted-foreground">
                  What the film goes into matters more than a finished spec. If you know your first order and a yearly estimate, add both, since they change how a
                  first run gets sized.
                </p>
              </Reveal>
              <Reveal delay={0.1} className="mt-10 border-t border-border pt-8">
                <p className="label text-muted-foreground">Starting from an idea?</p>
                <p className="mt-4 leading-[1.65] text-muted-foreground">
                  You don&apos;t need the right words or a full spec. Describe what you&apos;re making, what the film touches and what it has to survive. Our engineers
                  will take it from there.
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
          <div className="lg:col-span-7">
            <SpecForm />
          </div>
        </div>
      </section>

      <Section tone="card">
        <SectionHeading title="What happens next." />
        <div className="mt-12">
          <Timeline
            steps={[
              { title: "Share your ideas and ask your questions", body: "Blank fields are fine. Tell us how the film is used and processed. Our engineers work with you directly to fine tune how the film performs." },
              { title: "You'll get a sample, if you asked for one", body: "About two square yards of in-stock film, shipped within two business days, before you commit or place an order." },
              { title: "We'll send a quote", body: "It states the minimum, the price and the ship date for your order." },
              { title: "You send a purchase order when you're ready", body: "When the sample and the quote work for you, send a PO and we'll extrude your film to order." },
            ]}
          />
        </div>
      </Section>
      <Related keys={["firstOrder", "pricing", "checklist"]} />
    </>
  );
}
