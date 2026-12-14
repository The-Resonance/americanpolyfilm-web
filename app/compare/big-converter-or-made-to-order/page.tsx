import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { DataTable } from "@/components/blocks/data-table";
import { TabTable } from "@/components/blocks/tab-table";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Big converter or made to order", description: pages.bigVsMto.question };

const compareRows: [string, string, string][] = [
  ["Getting a sample", "Often a formal request, and sometimes weeks or months", "In stock film ships within two days"],
  ["Who you talk to", "Forms and general inboxes", "People who know the film, by phone or email"],
  ["Minimums", "Can be high and firm", "About 1,500 to 2,000 lb for a standard run"],
  ["Pricing", "May shift as company priorities shift", "Fair and steady"],
  ["Your priority", "TPU may be one small line among many", "TPU film is what we do"],
  ["Range and scale", "Broad portfolios, global sites", "Focused on TPU, made in the U.S."],
];

export default function BigVsMtoPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("compare")}
        question={pages.bigVsMto.question}
        title="Big film converter or made to order maker?"
        lede="Both can make good TPU film. The difference usually shows up before your first order and after it."
      />

      <Section className="pt-0 md:pt-0">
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
          <DataTable
            caption="A large multiproduct supplier compared with American Polyfilm"
            highlight={2}
            head={["", "Large multiproduct supplier", "American Polyfilm"]}
            rows={compareRows}
          />
        </div>
      </Section>

      <section className="grid lg:grid-cols-2">
        <Reveal className="bg-card bleed-l py-20 md:py-28">
          <p className="label text-muted-foreground">When a big supplier makes sense</p>
          <p className="display mt-6 max-w-[20ch] text-[length:var(--step-4)]">Sometimes a large supplier is the right choice.</p>
          <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-muted-foreground">
            If you need plants on several continents, a long list of materials beyond TPU, or volumes that call for many lines running at once, go big. If
            that&apos;s you, we&apos;ll tell you.
          </p>
        </Reveal>
        <Reveal delay={0.06} className="on-brand bg-primary bleed-r py-20 text-brand-foreground md:py-28">
          <p className="label text-brand-foreground/85">When made to order makes sense</p>
          <p className="display mt-6 max-w-[20ch] text-[length:var(--step-4)]">Samples this week, not next quarter.</p>
          <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-brand-foreground/90">
            Still developing the product? Want someone who&apos;ll answer a technical question without opening a ticket? Or just want a second source?
            That&apos;s where we fit.
          </p>
        </Reveal>
      </section>
      <div className="shell py-10">
        <p className="text-[length:var(--fs-lead)]">It&apos;s less about better or worse, and more about which fits your project.</p>
      </div>

      <CtaBand title="Request a sample and see for yourself." body="Send what you have. In stock samples ship within two business days." action="Request a sample" />
      <Related keys={["argotec", "compare", "minimum"]} />
    </>
  );
}
