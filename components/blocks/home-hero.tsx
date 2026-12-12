import Image from "next/image";
import { pages, primaryCta } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { FilmStack } from "@/components/elements/film-stack";
import { RotatingWord } from "@/components/blocks/rotating-word";

const markets = ["medical devices", "industrial parts", "textile laminates", "outdoor gear", "inflatables", "defense programs"];

/**
 * Home hero, from the portal wireframe. The line rotates through the six end
 * markets. The photo is a 64 px cut panel (R1) and the film stack sits across
 * its seam, so the material is in the composition, not a caption.
 */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="shell grid gap-14 pb-20 pt-10 md:pt-16 lg:min-h-[calc(100dvh-80px)] lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="flex items-baseline gap-3 font-mono text-[0.875rem] leading-snug text-muted-foreground">
              <span aria-hidden className="label cut-8 shrink-0 bg-ink py-0.5 pl-2 pr-1.5 text-ink-foreground">
                Q
              </span>
              <span className="max-w-[42ch]">{pages.home.question}</span>
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="display mt-8 text-[length:clamp(2.5rem,1.2rem+4.2vw,4.5rem)] leading-[1.02]">
              TPU film for
              <br />
              <RotatingWord words={markets} />
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[34ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">
              Made to order in the run size you need. Family run in Branford, Connecticut, since 1998.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <ActionLink href={primaryCta.href} size="lg">
                {primaryCta.label}
              </ActionLink>
              <TextLink href={pages.checklist.href}>Get the spec checklist</TextLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative lg:col-span-6 lg:-mr-[max(0px,calc((100vw-1360px)/2))]">
          <div className="cut-64 relative aspect-[4/3] overflow-hidden bg-ink lg:aspect-[4/5] lg:max-h-[calc(100dvh-160px)]">
            <Image
              src="/media/tower.webp"
              alt="The blown film tower in Branford, with clear TPU film rising off the die"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[40%_50%]"
            />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(195deg,transparent_50%,rgba(15,18,44,0.7))]" />
            <FilmStack className="absolute bottom-6 left-6 w-[42%] max-w-[260px] md:bottom-10 md:left-10" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
