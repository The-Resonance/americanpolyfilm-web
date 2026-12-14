import { StatementScroll } from "@/components/blocks/statement-scroll";
import { Confirm } from "@/components/wireframe/confirm";
import Image from "next/image";
import Link from "next/link";
import { pages } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";
import { HeroVideo } from "@/components/blocks/hero-video";

// The three proof points, word for word from John's copy doc (v1).
const proof = [
  { title: "Samples in days, not months.", body: <>In stock film ships within two business days, or overnight if you send a FedEx account number. You get about two square yards to work with, not a postage stamp swatch.<Confirm q={1} /></> },
  { title: "Production runs that make sense.", body: <>Standard runs start around 1,500 to 2,000&nbsp;lb.<Confirm q={1} /></> },
  { title: "Two ways to make film.", body: "Blown film up to about 100\" wide. Flat die film up to 36\", with a matte finish." },
];

/**
 * Home hero after the T1 Energy reference: real footage of the line full
 * screen, the header floating over it, the headline set light at the bottom
 * left with one ask, and a small card bottom right that leads to the
 * checklist. Square corners, as in the APi brand. Under it, the electric blue
 * spec band from the Melt Strength boards.
 */
export function HomeHero() {
  return (
    <>
      {/* After ON.energy: the hero holds still (sticky) and the statement card slides up over it */}
      <div className="relative">
      {/* Full screen footage on every size, the words at the bottom over a navy fade */}
      <section className="on-ink sticky top-0 -mt-16 h-[100svh] min-h-[620px] overflow-hidden bg-ink text-white md:-mt-[72px] md:min-h-[680px]">
        <div className="absolute inset-0">
          <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0.45)_0%,rgba(2,14,29,0)_22%,rgba(2,14,29,0.15)_40%,rgba(2,14,29,0.9)_100%)] md:bg-[linear-gradient(180deg,rgba(2,14,29,0.45)_0%,rgba(2,14,29,0)_22%,rgba(2,14,29,0)_45%,rgba(2,14,29,0.72)_100%)]" />
        </div>

        <div className="shell absolute inset-x-0 bottom-0 flex flex-col gap-8 pb-10 md:bottom-0 md:flex-row md:items-end md:justify-between md:pb-14 md:pt-0">
          <Reveal className="max-w-[44rem]">
            <h1 className="display text-[length:var(--fs-display)] leading-[1] tracking-[-0.03em] md:text-[clamp(3rem,1.4rem+3.6vw,5.25rem)]">TPU film, made to order.</h1>
            <p className="mt-4 text-[length:var(--fs-lead)] leading-[1.45] text-white/80">From your first sample to full&nbsp;production.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ActionLink href={pages.spec.href} tone="light">
                Request a sample
              </ActionLink>
              <TextLink href={pages.checklist.href} className="text-white">
                Download the spec checklist
              </TextLink>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="hidden shrink-0 md:block">
            <Link
              href={pages.checklist.href}
              className="group flex w-full items-stretch gap-4 border-t border-white/15 pt-6 transition-colors md:w-[22rem] md:border-t-0 md:bg-ink/70 md:p-3 md:backdrop-blur-md md:hover:bg-ink/85"
            >
              <span className="flex flex-1 flex-col justify-between py-1 md:pl-1">
                <span className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-white/80">
                  <span aria-hidden className="size-1.5 bg-white" />
                  Checklist
                </span>
                <span className="mt-3 text-[0.9375rem] leading-[1.35] text-white decoration-1 underline-offset-4 group-hover:underline">
                  {pages.checklist.question}
                </span>
              </span>
              <span className="relative block aspect-square w-24 shrink-0 overflow-hidden bg-ice">
                <Image src="/media/film-light.webp" alt="" fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <StatementScroll />
      </div>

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
