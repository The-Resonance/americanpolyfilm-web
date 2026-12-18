import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";
import { Note } from "@/components/blocks/note";
import { ActionLink } from "@/components/site/action-link";

export const metadata: Metadata = {
  title: "How to qualify a second TPU film supplier",
  description: "A practical guide for engineering and quality teams adding a second source of TPU film without stopping production.",
};

const steps = [
  {
    title: "Write down what the current film actually does",
    body: "Go beyond the data sheet. Record the grade, thickness, width, hardness and finish, and how the film behaves in your process: weld settings, die cutting, lamination and sterilization.",
    ask: "Put the numbers you already measure on the spec. They become the bar the new film has to clear.",
  },
  {
    title: "Ask for the supplier packet",
    body: "Your quality team will want the quality certificate, the TDS and SDS for the grade, and the compliance letters before anyone runs a sample.",
    ask: "Ask for it in your first email, so documents and samples move at the same time.",
  },
  {
    title: "Run samples through your own process",
    body: "Test the new film side by side with the current one, on your own equipment, at the same settings. Note anything you had to change.",
    ask: "Ask for enough film to run a real test, not a swatch. Our in-stock samples are about two square yards.",
  },
  {
    title: "Run a pilot on the line",
    body: "A short production run settles what a bench test can't: whether every roll matches, how the roll unwinds and how it ships.",
    ask: "Size it with the pilot run planner, and ask whether one run can cover the pilot and the next build.",
  },
  {
    title: "Close it out in your own quality system",
    body: "Follow your change control and validation process for a new material source. What that takes depends on your product, not on the film supplier.",
    ask: "Ask the supplier what they'll tell you, and when, if anything about the film or the process changes.",
  },
];

export default function SecondSourcePage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("resources")}
        question={pages.secondSource.question}
        title="Qualify a second source without stopping the line."
        lede="Teams add a second film supplier to cut supply risk, shorten lead times or find a minimum that fits. Here's the order of steps that keeps production running while you do it."
      >
        <ActionLink href={pages.supplierPacket.href} size="lg">Get the supplier packet</ActionLink>
      </PageIntro>

      <Section>
        <Note className="mb-14" title="Why two suppliers?">
          <p>If one supplier makes all your film, one late truck or one shutdown can stop your product. A second qualified source means you have somewhere to turn. Qualifying one means proving the new film works in your product as well as the current one does.</p>
        </Note>
        <ol className="relative grid gap-0">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={0.03} className="grid gap-6 border-t border-border py-12 md:grid-cols-12 md:gap-10 md:py-16">
              <div className="md:col-span-1">
                <span aria-hidden className="num flex size-10 items-center justify-center bg-brand font-mono text-brand-foreground">
                  {i + 1}
                </span>
              </div>
              <div className="md:col-span-6">
                <h2 className="display text-[length:var(--fs-h2)] leading-[1.06]">{s.title}</h2>
                <p className="mt-5 max-w-[54ch] text-[length:var(--fs-lead)] leading-[1.55] text-muted-foreground">{s.body}</p>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <div className="bg-accent p-6">
                  <p className="text-[0.875rem] font-medium text-primary">What to ask for</p>
                  <p className="mt-2 leading-[1.55]">{s.ask}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
        <p className="mt-6 max-w-[70ch] border-t border-border pt-8 text-[0.875rem] leading-[1.6] text-muted-foreground">
          This is a working order of steps, not regulatory advice. Your own quality system decides what a material change needs.
        </p>
      </Section>

      <CtaBand
        title="Start with the packet and a sample."
        body="Both can be on their way this week."
        secondary={{ label: "Get the supplier packet", href: pages.supplierPacket.href }}
      />
      <Related keys={["argotec", "bigVsMto", "quality"]} />
    </>
  );
}
