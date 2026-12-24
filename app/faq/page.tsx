import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { QuestionList, type QA } from "@/components/blocks/question-list";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Confirm } from "@/components/wireframe/confirm";
import { TextLink } from "@/components/site/action-link";

export const metadata: Metadata = { title: "Questions buyers ask before ordering TPU film", description: pages.faq.question };

const groups: { title: string; items: QA[] }[] = [
  {
    title: "Getting started",
    items: [
      { q: "What is TPU film?", a: "TPU (thermoplastic polyurethane) is a plastic that stretches and springs back like rubber, but melts when heated. That means it can be made into thin film, then welded, sealed or bonded to fabric. It's used in medical products, outerwear, inflatables and industrial parts." },
      { q: "I have an idea, but not a spec. Can you help?", a: "Yes. Most projects start that way. Tell us what the film has to do, and we'll recommend a grade, thickness and hardness, then send samples you can test." },
      { q: "Do you work with researchers, students and inventors?", a: <>Yes. Some of our favorite projects started in university labs. Most begin with a sample, which may be all a study or prototype needs at first.<Confirm q={13} /></> },
    ],
  },
  {
    title: "Before you order",
    items: [
      { q: "What is the minimum order for TPU film?", a: <>About 1,500 to 2,000 lb for a standard production run. Your quote states it for your thickness and width, so you know where you stand before you commit. Sample rolls are available too.<Confirm q={1} /></> },
      { q: "What's the smallest amount I can get?", a: "A sample. In-stock film ships within two business days, and you get about two square yards. If you need more than a sample but only a few feet of film, we're not the right supplier, and we'll tell you so." },
      { q: "Do you keep TPU film in stock?", a: "Production runs are extruded to order for your project. We keep film on hand for samples, so samples ship within two business days." },
      { q: "How long does a made to order run take?", a: "Your quote gives a lead time for your order, and we tell you early if it moves." },
      { q: "Can I get a sample before I order?", a: "Yes. In-stock film ships within two business days, before you commit or place an order. You get about two square yards to work with." },
    ],
  },
  {
    title: "The film",
    items: [
      { q: "What thickness and width can you make?", a: "From 1 mil (25 microns) to 40 mil (1 mm). Blown film up to about 100 inches wide, depending on thickness, and flat die film up to 30 inches." },
      { q: "Which TPU grade should I use?", a: <>It depends on where the film goes. Polyether resists skin oils, holds up in humid conditions and stays flexible in the cold. Polyester is the tough, puncture resistant workhorse and works as a heat activated adhesive, though it breaks down over time in high humidity. Aliphatic is UV stable and doesn&apos;t yellow. Not sure? Try the <TextLink href={pages.filmFinder.href}>film finder</TextLink>, or we&apos;ll send more than one to test.</> },
      { q: "Can you make matte film?", a: "Yes. Our flat die line makes matte film up to 30 inches wide, without processing aids. Capacity is still growing, so ask early." },
      { q: "Can you add color, flame retardant or antistatic properties?", a: "Yes. Film can be made with antistatic properties, flame resistance, UV resistance, antimicrobial additives, and mold, mildew and fungus resistance. For color, we match a sample you send, or we can sample you colors we run regularly." },
      { q: "Can you supply film on a carrier sheet or liner?", a: "Not in house. Tell us how your film gets processed and we'll tell you whether you need one, and who can add it." },
      { q: "Do you make window film?", a: "We make aliphatic TPU that can be used in flexible window products." },
    ],
  },
  {
    title: "Quality and shipping",
    items: [
      { q: "Are you ISO 13485 certified?", a: "We hold ISO 9001:2015 and have been ISO certified since 2007. We aren't ISO 13485 certified. Tell us what your quality team requires and we'll show you how we support it." },
      { q: "Do you provide data sheets and compliance letters?", a: "Yes. A TDS, an SDS and compliance letters are available for every grade." },
      { q: "Can I return film?", a: "Your film is made to order, so it can't be returned unless it misses the spec on your purchase order. If it does, we issue an RMA, then rework it, credit your account or refund you in full. We cover the rework, freight and handling." },
      { q: "Do you ship internationally?", a: "Yes. We charge a crating fee for international shipments going ocean freight." },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.faq.question}
        title="Questions people ask before ordering TPU film."
        lede="Mostly the minimum, stock, timing, sizes and samples. Here are the straight answers."
      />
      {groups.map((g, i) => (
        <Section key={g.title} tone={i % 2 ? "paper" : "card"} tight>
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 className="label text-muted-foreground lg:col-span-3 lg:pt-7">{g.title}</h2>
            <div className="lg:col-span-9">
              <QuestionList items={g.items} />
            </div>
          </div>
        </Section>
      ))}
      <CtaBand title="Didn't see your question?" body="Call and a person picks up, or send what you have." secondary={{ label: "Contact", href: pages.contact.href }} />
      <Related keys={["howToOrder", "films", "glossary"]} />
    </>
  );
}
