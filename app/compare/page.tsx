import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { CtaBand } from "@/components/blocks/cta-band";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Compare TPU film suppliers", description: pages.compare.question };

const questions = [
  { q: "How fast can I get a sample, and how much do I get?", a: "In stock film ships within two business days. You get about two square yards." },
  { q: "What's the minimum order?", a: "About 1,500 to 2,000 lb for a standard run." },
  { q: "Which hardness scale do you work in?", a: "Shore A." },
  { q: "How wide can you go?", a: "Blown film up to about 100 inches, flat die film up to 36 inches." },
  { q: "Can you match a color?", a: "Yes." },
  { q: "When I call, who picks up?", a: "One of our on-site team members who will answer to your question (or will connect you with the person you're looking for)." },
  { q: "Where is the film made?", a: "In Branford Connecticut, just as it has been since 1998." },
  { q: "Will you tell me if we're not a fit?", a: "Yes. Within the first few minutes." },
];

export default function ComparePage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.compare.question}
        title="What to ask any TPU film supplier before you order."
        lede="There's no single best TPU film supplier, only a better or worse fit for what you're making. Ask these questions of us and of everyone else."
      />

      <Section className="pt-0 md:pt-0">
        <h2 className="display mb-10 text-[length:var(--fs-h2)] leading-[1.04]">The questions (and our answers)</h2>
        <div className="hidden grid-cols-12 gap-8 border-b border-foreground pb-4 md:grid">
          <p className="label col-span-1 text-muted-foreground">No.</p>
          <p className="label col-span-6 text-muted-foreground">Ask them</p>
          <p className="label col-span-5 text-primary">Our answer</p>
        </div>
        <ol>
          {questions.map((item, i) => (
            <Reveal as="li" key={item.q} delay={Math.min(i, 4) * 0.03} className="grid gap-3 border-b border-border py-7 md:grid-cols-12 md:gap-8">
              <span className="num font-mono text-muted-foreground md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-[length:var(--fs-lead)] leading-snug md:col-span-6">{item.q}</p>
              <p className="text-[1.0625rem] leading-[1.55] md:col-span-5">{item.a}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-10 text-[length:var(--fs-lead)]">If a supplier can&apos;t answer these quickly, that tells you something too.</p>
      </Section>

      <Section tone="card">
        <p className="label text-muted-foreground">Go deeper</p>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {(["bigVsMto", "argotec"] as const).map((k, i) => (
            <Reveal key={k} delay={i * 0.06}>
              <Link
                href={pages[k].href}
                className={`group flex min-h-[260px] flex-col justify-between p-8 transition-colors md:p-10 ${i === 0 ? "on-ink bg-ink text-ink-foreground hover:bg-primary" : "bg-background hover:bg-accent"}`}
              >
                <span className="flex items-start justify-between gap-6">
                  <span className="display text-[length:var(--step-4)]">{pages[k].title}</span>
                  <ArrowRight aria-hidden className="size-6 shrink-0 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.5} />
                </span>
                <span className={`max-w-[40ch] text-[1.0625rem] ${i === 0 ? "text-ink-muted" : "text-muted-foreground"}`}>{pages[k].question}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand title="Run the checklist on us." body="Then run it on everyone else, and go with the better fit." secondary={{ label: "Download the spec checklist", href: pages.checklist.href }} />
    </>
  );
}
