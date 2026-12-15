import { Reveal } from "@/components/site/reveal";
import { ActionLink } from "@/components/site/action-link";
import { pages, primaryCta } from "@/lib/site";

/**
 * From first sample to full production: the line in the house heading style
 * (sentence case, second half in the lighter tone) on white, the button beside
 * it, and the people video in its own frame below. No text over footage.
 */
export function SampleCard() {
  return (
    <section aria-labelledby="sample-heading" className="section-y bg-white text-ink">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h2 id="sample-heading" className="display max-w-[20ch] text-balance text-[length:var(--fs-h2)] leading-[1.04]">
              From your first sample <span className="text-ink/40">to full&nbsp;production.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5 lg:justify-self-end">
            <ActionLink href={pages.spec.href} tone="ink">
              {primaryCta.label}
            </ActionLink>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mt-12 md:mt-16">
          {/* John: the people behind the brand go here, since part of what APi sells is the relationship */}
          <div data-wf-graphic="Video: the APi team at work in Branford" className="aspect-[4/3] w-full bg-ink md:aspect-[21/9]" />
        </Reveal>
      </div>
    </section>
  );
}
