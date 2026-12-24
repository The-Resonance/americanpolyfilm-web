import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { SwipeRow } from "@/components/site/swipe-row";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";
import { Note } from "@/components/blocks/note";
import { ActionLink } from "@/components/site/action-link";

export const metadata: Metadata = {
  title: "TPU film vs PVC, silicone and polyethylene",
  description: "How TPU film compares to flexible PVC, silicone and polyethylene film on stretch, toughness, welding, breathability and plasticizers.",
};

const criteria = ["Stretch and recovery", "Toughness", "Welding and sealing", "Breathability", "How it stays flexible"] as const;

const materials: { name: string; ours?: boolean; best: string; rows: Record<(typeof criteria)[number], string> }[] = [
  {
    name: "TPU",
    ours: true,
    best: "Products that flex, touch skin, get welded and have to last.",
    rows: {
      "Stretch and recovery": "Stretches and comes back to shape.",
      Toughness: "High abrasion, tear and puncture resistance.",
      "Welding and sealing": "Heat, radio frequency (RF) and ultrasonic welds. Polyether welds easily.",
      Breathability: "Breathable grades let vapor out. Barrier grades keep it in.",
      "How it stays flexible": "Flexible by its chemistry, with no plasticizer added.",
    },
  },
  {
    name: "Flexible PVC",
    best: "Low cost parts where plasticizers aren't a concern.",
    rows: {
      "Stretch and recovery": "Flexible, with less recovery and less low temperature flexibility than TPU.",
      Toughness: "Moderate.",
      "Welding and sealing": "RF welds well.",
      Breathability: "A barrier.",
      "How it stays flexible": "Added plasticizers, which leach out and make PVC brittle over time.",
    },
  },
  {
    name: "Silicone",
    best: "High heat, and very soft parts that are molded rather than welded.",
    rows: {
      "Stretch and recovery": "Very stretchy and soft.",
      Toughness: "Lower tear strength than TPU.",
      "Welding and sealing": "Doesn't heat weld. It's bonded or molded instead.",
      Breathability: "Lets gas through.",
      "How it stays flexible": "Flexible by its chemistry.",
    },
  },
  {
    name: "Polyethylene",
    best: "Low cost moisture barriers and\u00a0packaging.",
    rows: {
      "Stretch and recovery": "Flexible, but not elastic.",
      Toughness: "Lower abrasion resistance than TPU.",
      "Welding and sealing": "Heat seals, but is notoriously difficult to bond.",
      Breathability: "A good moisture barrier.",
      "How it stays flexible": "Flexible by its chemistry.",
    },
  },
];

export default function TpuVsOtherPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("resources")}
        question={pages.tpuVsOther.question}
        title="Is TPU the right film for your product?"
        lede="TPU film can do some pretty amazing things, but it can't do everything. Is it the right choice for your project?"
      >
        <ActionLink href={pages.filmFinder.href} size="lg">Try the film finder</ActionLink>
      </PageIntro>

      <Section>
        <Note className="mb-14" title="What is TPU film?">
          <p>Thermoplastic polyurethane film is a plastic that stretches like rubber and springs back. That mix of stretch and toughness is why it ends up in everything from wound dressings and rain jackets to inflatable structures and paint protection.</p>
        </Note>
        {/* Desktop: one comparison grid. Mobile: one card per material. */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-[14rem_repeat(4,minmax(0,1fr))] gap-px bg-border">
            <div className="bg-background" />
            {materials.map((m) => (
              <div key={m.name} className={cn("p-6", m.ours ? "on-brand bg-primary text-brand-foreground" : "bg-card")}>
                <p className="display text-[length:var(--fs-h3)]">{m.name}</p>
              </div>
            ))}
            {criteria.map((c) => (
              <div key={c} className="contents">
                <div className="bg-background p-6 pl-0 font-medium">{c}</div>
                {materials.map((m) => (
                  <div key={m.name + c} className={cn("p-6 text-[0.875rem] leading-[1.55]", m.ours ? "bg-accent text-foreground" : "bg-card text-muted-foreground")}>
                    {m.rows[c]}
                  </div>
                ))}
              </div>
            ))}
            <div className="bg-background p-6 pl-0 font-medium">Best for</div>
            {materials.map((m) => (
              <div key={m.name + "best"} className={cn("p-6 text-[0.875rem] font-medium leading-[1.55]", m.ours ? "bg-accent" : "bg-card")}>
                {m.best}
              </div>
            ))}
          </div>
        </div>
        <div className="lg:hidden">
          <SwipeRow label="Materials compared" listClassName="-mx-[var(--gutter)] scroll-px-[var(--gutter)] gap-3 px-[var(--gutter)]" controlsClassName="md:flex">
          {materials.map((m, i) => (
            <li key={m.name} className="w-[85%] shrink-0 snap-start sm:w-[60%]">
            <Reveal delay={i * 0.04} className={cn("h-full p-7", m.ours ? "on-brand bg-primary text-brand-foreground" : "bg-card shadow-[inset_0_0_0_1px_var(--border)]")}>
              <h2 className="display text-[length:var(--fs-h3)]">{m.name}</h2>
              <p className={cn("mt-2 font-medium", m.ours ? "text-brand-foreground" : "")}>{m.best}</p>
              <dl className="mt-6 grid gap-4">
                {criteria.map((c) => (
                  <div key={c}>
                    <dt className={cn("text-[0.875rem]", m.ours ? "text-brand-foreground/75" : "text-muted-foreground")}>{c}</dt>
                    <dd className="mt-1 leading-[1.5]">{m.rows[c]}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            </li>
          ))}
          </SwipeRow>
        </div>
        <p className="mt-8 max-w-[70ch] text-[0.875rem] leading-[1.6] text-muted-foreground">
          These are general traits of each material family. Grades within a family vary, so test samples in your own process before you choose.
        </p>
        <p className="mt-3 max-w-[70ch] text-[0.875rem] leading-[1.6] text-muted-foreground">
          A plasticizer is an additive that makes a stiff plastic soft. RF welding uses radio waves to fuse film. Breathable film lets water vapor pass through.
        </p>
      </Section>

      <Section tone="card">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading title="When TPU is the right call." />
            <ul className="mt-8 grid gap-4 text-[1.0625rem] leading-[1.6]">
              <li>The film flexes, stretches or gets handled, and has to keep its shape.</li>
              <li>It sits against skin, or has to breathe.</li>
              <li>It gets heat, RF or ultrasonic welded into a bag, bladder or seam.</li>
              <li>Your program wants to avoid plasticizers. TPU is the go to replacement for PVC.</li>
            </ul>
          </Reveal>
          <Reveal delay={0.06}>
            <SectionHeading title="When another choice makes sense." />
            <ul className="mt-8 grid gap-4 text-[1.0625rem] leading-[1.6] text-muted-foreground">
              <li>You need PVC or polyethylene film. We don&apos;t make either.</li>
              <li>You need adhesive backed or lined film. We&apos;ll name partners who do it.</li>
            </ul>
          </Reveal>
        </div>
      </Section>

      <CtaBand title="Not sure TPU fits? Ask before you spec it." body="Tell us what the product does. If another film is the better call, we'll say so." secondary={{ label: "Try the film finder", href: pages.filmFinder.href }} />
      <Related keys={["filmFinder", "films", "glossary"]} />
    </>
  );
}
