import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { QuestionList, type QA } from "@/components/blocks/question-list";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";

export const metadata: Metadata = { title: "Questions buyers ask before ordering TPU film", description: pages.faq.question };

const groups: { title: string; items: QA[] }[] = [
  {
    title: "Before you order",
    items: [
      { q: "What is the minimum order for TPU film?", a: "About 1,500 to 2,000 lb for a standard production run. Your quote states it for your thickness and width, so you know where you stand before you commit." },
      { q: "Do you keep TPU film in stock?", a: "Production runs are extruded to order for your program. We keep sample inventory, so in stock film for samples ships within two business days." },
      { q: "How long does a made to order run take?", a: "Your quote gives a ship date for your order, and we tell you early if it moves." },
      { q: "Can I get a sample before I order?", a: "Yes. In stock film ships within two business days, before you commit or place a PO. You get about two square yards to work with." },
    ],
  },
  {
    title: "The film",
    items: [
      { q: "What thickness and width can you make?", a: "From 1 mil (25 microns) to 40 mil (1 mm). Blown film up to about 100 inches wide, depending on thickness, and flat die film up to 36 inches." },
      { q: "Which TPU grade should I use?", a: "It depends on where the film goes. Polyether resists skin oils, holds up in humid conditions and stays flexible in the cold. Polyester is the tough, puncture resistant workhorse and works as a heat activated adhesive, though it breaks down over time in high humidity. Aliphatic is UV stable and doesn't yellow." },
      { q: "Can you make matte film?", a: "Yes. Our flat die line makes matte film up to 36 inches wide, without processing aids. Capacity is still growing, so ask early." },
      { q: "Can you add color, flame retardant or antistatic properties?", a: "Yes. Film can be formulated with antistatic properties, flame resistance, UV resistance, antimicrobial additives, and mold, mildew and fungus resistance. For color, we match a sample you send." },
      { q: "Can you supply film on a carrier sheet or liner?", a: "Not in house. Tell us how yours is processed and we'll say whether you need one." },
      { q: "Do you make window film?", a: "No. We don't make film for windows." },
    ],
  },
  {
    title: "Quality and shipping",
    items: [
      { q: "Are you ISO 13485 certified?", a: "We hold ISO 9001:2015 and have been ISO certified since 2007. We aren't ISO 13485 certified. Tell us what your quality team requires and we'll show you how we support it." },
      { q: "Do you provide data sheets and compliance letters?", a: "Yes. A TDS, an SDS and compliance letters are available for every grade." },
      { q: "Can I return film?", a: "Film is made to order, so it can't be returned unless it misses the spec on your PO. If it does, we issue an RMA, then rework it, credit your account or refund you in full, and we cover the rework, freight and handling." },
      { q: "Who pays freight?", a: "You pay packaging, freight and customs, and you can name your own shipping agent. You take title when your carrier signs for the film at our dock." },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.faq.question}
        title="Questions buyers ask before ordering TPU film."
        lede="Mostly the minimum, stock, timing, sizes and samples. Here are the straight answers."
      />
      {groups.map((g, i) => (
        <Section key={g.title} tone={i % 2 ? "card" : "paper"} tight>
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 className="label text-muted-foreground lg:col-span-3 lg:pt-7">{g.title}</h2>
            <div className="lg:col-span-9">
              <QuestionList items={g.items} defaultOpen={i === 0 ? 0 : null} />
            </div>
          </div>
        </Section>
      ))}
      <CtaBand tone="blue" title="Didn't see your question?" body="Call and a person picks up, or send what you have." action="Send your spec" secondary={{ label: "Contact", href: pages.contact.href }} />
      <Related keys={["minimum", "leadTime", "films"]} />
    </>
  );
}
