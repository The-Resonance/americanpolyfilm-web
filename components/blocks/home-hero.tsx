import { StatementScroll } from "@/components/blocks/statement-scroll";
import { Confirm } from "@/components/wireframe/confirm";
import { pages, primaryCta } from "@/lib/site";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { HeroVideo } from "@/components/blocks/hero-video";

// The industry word in the headline, as John proposed it.
const heroIndustries = ["medical devices,", "apparel,", "outdoor gear,", "inflatables,", "industrial parts,", "defense,"];

// The spec band under the hero
const heroSpecs = [
  { k: "Thickness", v: "1 to 40 mil" },
  { k: "Width", v: "Up to 100 in" },
  { k: "Hardness", v: "Shore A" },
  { k: "Samples", v: "In 2 days" },
];

// The three proof points, word for word from John's copy doc (v1).
const proof = [
  { title: "Samples in days, not months.", body: <>In stock film samples ship within two business days so you can stop waiting and start bringing your project to&nbsp;life.<Confirm q={1} /></> },
  { title: "Production runs that make sense.", body: <>Standard runs start around 1,500 to 2,000&nbsp;lb.<Confirm q={1} /></> },
  { title: "Film in the form you need it.", body: <>Blown film up to about 100&quot; wide. Flat die film up to 36&quot;, color matched and ready to&nbsp;use.</> },
];

/**
 * Home hero, option 2 from the hero lab: the headline with the industry word
 * cycling across the full width, John's subhead and one ask on a ruled line,
 * the footage as a wide strip, the spec numbers under it. Nothing over an image.
 */
export function HomeHero() {
  return (
    <>
      {/* Option 2 from the hero lab, after Glide: the type owns the top at full width, the footage runs as a wide short strip under it, the numbers close it. No text sits over an image. */}
      <section className="bg-white text-ink">
        <div className="shell pt-12 md:pt-16">
          <Reveal>
            <h1 className="display max-w-[18ch] text-[clamp(2.5rem,1.2rem+5.6vw,7rem)] leading-[0.98] tracking-[-0.035em]">
              TPU film for <RotatingWord words={heroIndustries} className="text-primary" /> made to order in the size you&nbsp;need.
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-10 grid gap-8 border-t border-border pt-8 lg:grid-cols-12 lg:items-center">
              <p className="max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground lg:col-span-6">
                Family run in Branford, Connecticut since 1998. Extruded to order from 1 to 40&nbsp;mil and up to 100 inches wide, with a sample in days before you&nbsp;commit.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4 lg:col-span-6 lg:justify-end">
                <ActionLink href={pages.spec.href} tone="primary">
                  {primaryCta.label}
                </ActionLink>
                <TextLink href={pages.checklist.href}>Download the spec checklist</TextLink>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12} className="shell mt-10 md:mt-12">
          <div className="relative aspect-[16/9] overflow-hidden bg-ink md:aspect-[21/7]">
            <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
          </div>
        </Reveal>
        <dl className="shell grid grid-cols-2 gap-y-6 py-10 md:grid-cols-4">
          {heroSpecs.map((s, i) => (
            <div key={s.k} className={i % 2 ? "border-l border-border pl-5 md:pl-6" : i ? "md:border-l md:border-border md:pl-6" : ""}>
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground">{s.k}</dt>
              <dd className="num mt-2 text-[clamp(1.375rem,1rem+1.2vw,2rem)] leading-none tracking-[-0.02em]">{s.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <StatementScroll />

      {/* Proof points from the copy doc, ruled like a datasheet on the white page */}
      <section aria-label="Proof points" className="bg-white text-ink">
        <div className="shell section-y">
          <ul className="border-y border-ink md:grid md:grid-cols-3">
            {proof.map((p) => (
              <li key={p.title} className="border-b border-border py-6 last:border-b-0 md:border-b-0 md:border-l md:px-6 md:py-8 md:first:border-l-0 md:first:pl-0">
                <h2 className="display text-[1.375rem] leading-[1.2] tracking-[-0.015em] md:text-[1.5rem]">{p.title}</h2>
                <p className="mt-3 max-w-[38ch] text-[0.9375rem] leading-[1.55] text-muted-foreground">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
