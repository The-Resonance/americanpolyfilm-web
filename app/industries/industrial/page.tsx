import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section, SectionHeading } from "@/components/blocks/section";
import { MediaSplit } from "@/components/blocks/media-split";
import { CtaBand } from "@/components/blocks/cta-band";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Industrial TPU film", description: pages.industrial.question };

const additives = [
  { name: "Flame retardant", code: "FR", body: "Compounded into the film for jobs that have to meet a flame test." },
  { name: "UV protection", code: "UV", body: "You can add a UV additive to almost any film. If it has to stay clear for good, aliphatic film is UV stable on its own, no additive needed." },
  { name: "Antimicrobial", code: "AM", body: "Mixed in when the film is made, and it works with all of our resins." },
  { name: "Color and color matching", code: "CM", body: "Send us a target and we'll match it." },
  { name: "Antistatic", code: "AS", body: "Permanent static dissipative film, formulated into the compound." },
];

export default function IndustrialPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("industries")}
        question={pages.industrial.question}
        title="Tough TPU film, with the additives built in."
        lede="Flame retardant, UV protection, antimicrobial and custom color are mixed into the film as it's made. Nothing is coated on afterward."
        media={{ src: "/media/roller-steel.webp", alt: "Steel roller and bearing on the take off deck", priority: true }}
      />

      <Section>
        <SectionHeading title="What we can add." />
        <ul className="mt-12 grid gap-px bg-border md:grid-cols-2 xl:grid-cols-3">
          {additives.map((a, i) => (
            <Reveal as="li" key={a.code} delay={i * 0.04} className="flex flex-col gap-6 bg-background p-8 md:p-10">
              <span className="display text-[length:var(--step-5)] text-primary">{a.code}</span>
              <div>
                <h3 className="text-[length:var(--step-1)] font-semibold">{a.name}</h3>
                <p className="mt-2 leading-[1.6] text-muted-foreground">{a.body}</p>
              </div>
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
            <p className="text-[length:var(--step-1)] leading-[1.55]">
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
