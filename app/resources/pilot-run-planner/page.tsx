import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";
import { PilotPlanner } from "@/components/resources/pilot-planner";
import { Note } from "@/components/blocks/note";

export const metadata: Metadata = {
  title: "Pilot run planner for TPU film",
  description: "Work out how many pounds, square yards and linear yards of TPU film a pilot run needs, and how that compares to a production run.",
};

const tips = [
  { k: "Measure the film, not the part", v: "Use all the film each part takes off the roll, including the trim around a die cut, not just the finished part's area." },
  { k: "Count setup", v: "Every process change, new die and new operator uses up film before the first good part. Put it in the scrap allowance." },
  { k: "Plan the next build", v: "A pilot that passes turns into a production build. Sizing one run to cover both often costs less than two small orders." },
];

export default function PilotRunPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("resources")}
        question={pages.pilotRun.question}
        title="How much film does your pilot need?"
        lede="Enter your parts and the film each one uses. The planner shows the pounds, square yards and roll length you need, next to where a production run starts."
      />
      <Section>
        <Note className="mb-14" title="What's a pilot?">
          <p>A pilot is a small first run of your product. It proves the design and the process before you commit to full production. Researchers can use the planner the same way for a study or a batch of test parts.</p>
        </Note>
        <PilotPlanner />
      </Section>
      <Section tone="card">
        <SectionHeading title="Three things that change the number." />
        <dl className="mt-12 grid gap-10 md:grid-cols-3">
          {tips.map((t, i) => (
            <Reveal key={t.k} delay={i * 0.05}>
              <dt className="text-[length:var(--fs-h3)] tracking-[-0.01em]">{t.k}</dt>
              <dd className="mt-3 leading-[1.6] text-muted-foreground">{t.v}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>
      <Related keys={["sizeFirst", "minimum", "spec"]} />
    </>
  );
}
