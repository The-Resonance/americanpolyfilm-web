import { StatementScroll } from "@/components/blocks/statement-scroll";
import { Confirm } from "@/components/wireframe/confirm";
import { pages, primaryCta } from "@/lib/site";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { HeroVideo } from "@/components/blocks/hero-video";

// The industry word in the headline, as John proposed it.
const heroIndustries = ["medical devices,", "apparel,", "outdoor gear,", "inflatables,", "industrial parts,", "defense,"];

// The three proof points, word for word from John's copy doc (v1).
const proof = [
  { title: "Samples in days, not months.", body: <>In stock film samples ship within two business days so you can stop waiting and start bringing your project to&nbsp;life.<Confirm q={1} /></> },
  { title: "Production runs that make sense.", body: <>Standard runs start around 1,500 to 2,000&nbsp;lb.<Confirm q={1} /></> },
  { title: "Film in the form you need it.", body: <>Blown film up to about 100&quot; wide. Flat die film up to 36&quot;, color matched and ready to&nbsp;use.</> },
];

/**
 * Home hero after the design study: ink ground, the headline with the
 * industry word cycling, John's subhead and one ask on the left, the line
 * footage framed on the right. Then the blue statement card and the proof row.
 */
export function HomeHero() {
  return (
    <>
      {/* After the design study: the headline with the rotating industry on the left, the line footage framed on the right, sized to sit inside one screen with the header */}
      <section className="on-ink relative overflow-hidden bg-ink text-white">
        <div className="shell grid gap-10 py-12 md:py-16 lg:min-h-[min(calc(100svh-108px),46rem)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-14">
          <Reveal className="lg:col-span-7">
            <h1 className="display text-[clamp(2.125rem,1.1rem+4.2vw,5rem)] leading-[1.02] tracking-[-0.03em]">
              TPU film for{" "}
              <RotatingWord words={heroIndustries} className="text-ice underline decoration-white/30 decoration-1 underline-offset-[0.12em]" />
              <span className="block">made to order in the size you&nbsp;need.</span>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-white/80">
              Family run in Branford, Connecticut since 1998. Extruded to order from 1 to 40&nbsp;mil and up to 100 inches wide, with a sample in days before you&nbsp;commit.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ActionLink href={pages.spec.href} tone="light">
                {primaryCta.label}
              </ActionLink>
              <TextLink href={pages.checklist.href} className="text-white">
                Download the spec checklist
              </TextLink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink lg:aspect-[4/5]">
              <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
            </div>
          </Reveal>
        </div>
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
