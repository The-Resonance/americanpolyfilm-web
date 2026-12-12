import Image from "next/image";
import { pages, primaryCta } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { ApiMark } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";

/**
 * Home hero. The image is cut on the mark's slant, and a blue field carries the
 * mark across the seam so the brand sits in the composition, not on top of it.
 */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="shell grid gap-12 pb-16 pt-12 lg:min-h-[calc(100dvh-108px)] lg:grid-cols-12 lg:items-stretch lg:gap-0 lg:pb-0 lg:pt-0">
        <div className="flex flex-col justify-center lg:col-span-6 lg:py-20 lg:pr-10">
          <Reveal>
            <p className="flex items-baseline gap-3 font-mono text-[0.9375rem] leading-snug text-muted-foreground">
              <span aria-hidden className="label shrink-0 bg-ink px-1.5 py-0.5 text-ink-foreground">
                Q
              </span>
              <span className="max-w-[44ch]">{pages.home.question}</span>
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="display display-tight mt-8 text-[length:clamp(2.75rem,0.9rem+5.4vw,5.25rem)]">
              TPU film,
              <br />
              <span className="sm:whitespace-nowrap">made to order.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="display mt-6 text-[length:var(--step-3)] text-primary">From your first sample to full production.</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="measure mt-8 text-[length:var(--step-1)] leading-[1.5] text-muted-foreground">
              You&apos;ve got a product, a spec or half of one, and a short list of suppliers. The real question is which one will make your film, in
              your quantity, and still pick up the phone. We will.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <ActionLink href={primaryCta.href} size="lg">
                {primaryCta.label}
              </ActionLink>
              <TextLink href={pages.checklist.href}>Get the spec checklist</TextLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="relative min-h-[420px] lg:col-span-6 lg:-mr-[max(0px,calc((100vw-1360px)/2+3rem))]">
          <div
            className="absolute inset-0 bg-ink"
            style={{ clipPath: "polygon(19% 0, 100% 0, 100% 100%, 0 100%)" }}
          >
            <Image
              src="/media/rolls.webp"
              alt="Finished rolls of clear TPU film on the plant floor in Branford"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div
            className="on-brand absolute bottom-0 left-0 flex w-[62%] flex-col gap-5 bg-brand p-7 text-brand-foreground sm:w-[48%] md:p-9"
            style={{ clipPath: "polygon(0 0, 100% 0, calc(100% - 3.2rem) 100%, 0 100%)" }}
          >
            <ApiMark className="w-24 md:w-28" />
            <p className="max-w-[22ch] pr-8 text-[0.9375rem] leading-snug">Extruded in Branford, Connecticut. Family owned since 1998.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
