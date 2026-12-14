import type { Metadata } from "next";
import { Confirm } from "@/components/wireframe/confirm";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { MediaSplit } from "@/components/blocks/media-split";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Industrial TPU film", description: pages.industrial.question };

// What we can add, word for word from John's copy doc. Anti static is [CONFIRM] there.
const additives = [
  { name: "Flame retardant (FR)", body: "" },
  { name: "UV protection", body: "Yes, you can add a UV additive to almost any film. But if you need it to stay clear permanently, aliphatic film is UV stable on its own, with no additive needed." },
  { name: "Antimicrobial", body: "" },
  { name: "Color and color matching", body: "Send us a target and we'll match it." },
  { name: "Anti static", body: "", confirm: 6 },
];

export default function IndustrialPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("industries")}
        question={pages.industrial.question}
        title="Tough TPU films ready for whatever you throw at them."
        lede="Flame retardant, UV protection, antimicrobial and custom color are mixed into the film as it's made. Nothing is coated on afterward."
        media={{ src: "/media/roller-steel.webp", alt: "Steel roller and bearing on the take off deck", priority: true }}
      />

      <Section>
        <SectionHeading title="What we can add." />
        <ul className="mt-12 grid gap-px bg-border md:grid-cols-2 xl:grid-cols-3">
          {additives.map((a, i) => (
            <Reveal as="li" key={a.name} delay={i * 0.04} className="flex flex-col bg-background py-8 md:p-10">
              <h3 className="display text-[length:var(--step-3)] leading-[1.15]">{a.name}</h3>
              {a.body ? <p className="mt-3 leading-[1.6] text-muted-foreground">{a.body}</p> : null}
              {"confirm" in a ? <p className="mt-3"><Confirm q={a.confirm as number} /></p> : null}
            </Reveal>
          ))}
          <li className="on-ink hidden flex-col justify-end bg-ink p-8 text-ink-foreground md:p-10 xl:flex">
            <p className="text-[1.0625rem] leading-[1.55] text-ink-muted">Need a property that isn&apos;t here? Tell us the test it has to pass.</p>
          </li>
        </ul>
      </Section>

      <Section tone="card">
        <MediaSplit media={{ src: "/media/hopper.webp", alt: "Resin hopper feeding the extrusion line" }}>
          <p className="label text-muted-foreground">The odd jobs</p>
          <h2 className="display mt-5 text-[length:var(--step-4)]">People rarely start with TPU.</h2>
          <p className="mt-6 text-[1.0625rem] leading-[1.65] text-muted-foreground">
            They come to it after everything else failed. One customer recently tested our film in a fastening application that needed something thick and
            strong. If your problem is unusual, good. Tell us anyway.
          </p>
        </MediaSplit>
      </Section>

      <Section>
        <div className="grid gap-10 border-t border-foreground pt-12 lg:grid-cols-12">
          <h2 className="display text-[length:var(--step-4)] lg:col-span-5">What we don&apos;t do.</h2>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <p className="text-[length:var(--fs-lead)] leading-[1.55]">
              We don&apos;t apply adhesives, add liner sheets or do other post processing. We work on the Shore A hardness scale only.
            </p>
            <p className="mt-5 text-[1.0625rem] leading-[1.65] text-muted-foreground">When it&apos;s not us, we&apos;ll point you to someone who can help.</p>
          </Reveal>
        </div>
      </Section>

      <CtaBand title="Talk through your application." body="Describe the job and the test it has to pass. A person replies within one business day." action="Talk through your application" />
      <Related keys={["films", "processing", "faq"]} />
    </>
  );
}
