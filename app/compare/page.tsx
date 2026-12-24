import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { DataTable } from "@/components/blocks/data-table";
import { TabTable } from "@/components/blocks/tab-table";
import { CtaBand } from "@/components/blocks/cta-band";
import { Reveal } from "@/components/site/reveal";
import { VideoFeature } from "@/components/blocks/video-feature";

export const metadata: Metadata = { title: "Compare TPU film suppliers", description: pages.compare.question };

// Big converter or made to order now lives on this page (Lizzie, Dec 23: keep it here, not in a new window).
const compareRows: [string, string, string][] = [
  ["Getting a sample", "Often a formal request, sometimes weeks or months, and extended lead times", "In-stock film ships within two days"],
  ["Who you talk to", "Forms and general inboxes", "People who know the film, by phone or email"],
  ["Minimums", "Can be high and firm", "About 1,500 to 2,000 lb for a standard run. Sample rolls are available for the interim step before production."],
  ["Pricing", "May shift as company priorities shift", "Fair and steady"],
  ["Your priority", "TPU may be one small line among many", "TPU film is what we do"],
  ["Range and scale", "Broad portfolios, global sites", "Focused on TPU, made in the U.S."],
];

const questions = [
  { q: "How fast can I get a sample, and how much do I get?", a: "In-stock film ships within two business days. You get about two square yards." },
  { q: "What's the minimum order?", a: "About 1,500 to 2,000 lb for a standard run. Sample rolls are available too." },
  { q: "Which hardness scale do you work in?", a: "70 Shore A to 95 Shore A." },
  { q: "How wide can you go?", a: "Blown film up to about 100 inches, flat die film up to 30 inches." },
  { q: "Can you match a color?", a: "Yes." },
  { q: "When I call, who picks up?", a: "One of our on-site team members who can answer your question (or will connect you with the person you're looking for)." },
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

      <Section>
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
        <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">Big film converter or made to order maker?</h2>
        <p className="mt-5 max-w-[60ch] text-[length:var(--fs-lead)] text-muted-foreground">Both can make good TPU film. The difference usually shows up before your first order and after it.</p>
        <div className="mt-12">
          <TabTable
            className="md:hidden"
            label="Supplier"
            defaultIndex={1}
            rows={[
              { tab: "Large multiproduct supplier", items: compareRows.map(([k, v]) => ({ k, v })) },
              { tab: "American Polyfilm", items: compareRows.map(([k, , v]) => ({ k, v })) },
            ]}
          />
          <div className="hidden md:block">
            <DataTable caption="A large multiproduct supplier compared with American Polyfilm" highlight={2} head={["", "Large multiproduct supplier", "American Polyfilm"]} rows={compareRows} />
          </div>
        </div>
        <div className="mt-14 grid gap-px border border-border bg-border lg:grid-cols-2">
          <Reveal className="bg-card p-8 md:p-10">
            <p className="label text-muted-foreground">When a big supplier makes sense</p>
            <p className="display mt-6 max-w-[20ch] text-[length:var(--step-4)]">Sometimes a large supplier is the right choice.</p>
            <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-muted-foreground">If you need plants on several continents, or a long list of materials beyond TPU.</p>
          </Reveal>
          <Reveal delay={0.06} className="bg-card p-8 md:p-10">
            <p className="label text-muted-foreground">When made to order makes sense</p>
            <p className="display mt-6 max-w-[20ch] text-[length:var(--step-4)]">Samples this week, not next quarter.</p>
            <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-muted-foreground">
              Still developing the product? Want someone who&apos;ll answer a technical question without opening a ticket? Or just want a second source? That&apos;s where we fit.
            </p>
          </Reveal>
        </div>
        <p className="mt-10 text-[length:var(--fs-lead)]">It&apos;s less about better or worse, and more about which fits your project.</p>
      </Section>

      {/* From the January shoot plan (John, Dec 16) */}
      <VideoFeature title="The claims we make, and how we keep them." line="Each promise on the site, with how it actually works day to day." video="Video: Paul Cassella on the claims we make (90 s)" />
      <CtaBand title="Run the checklist on us." body="Then run it on everyone else, and go with the better fit." secondary={{ label: "Download the spec checklist", href: pages.checklist.href }} />
    </>
  );
}
