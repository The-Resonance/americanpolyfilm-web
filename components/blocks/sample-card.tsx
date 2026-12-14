"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { pages, primaryCta } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * A section after Digital Metal (A1): the bubble footage inside an inset card,
 * the line split across the top (first half left, second half right), and a
 * white ask bar with an electric blue button at the bottom. As it scrolls in,
 * the two halves rise out of a mask, the bar slides up and the footage settles
 * from a slight zoom. Square corners, as in the APi brand.
 */
export function SampleCard() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: el, start: "top 70%" };
        gsap.from(el.querySelectorAll("[data-rise]"), { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: st });
        gsap.from(el.querySelector("[data-bar]"), { y: 40, opacity: 0, duration: 0.9, ease: "expo.out", delay: 0.35, scrollTrigger: st });
        gsap.fromTo(
          el.querySelector("[data-media]"),
          { scale: 1.14 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="sample-heading" className="bg-white px-3 py-3 md:px-5 md:py-5">
      <div className="on-ink relative aspect-[4/5] overflow-hidden md:aspect-auto bg-ink text-white md:h-[min(100svh,56rem)] md:min-h-[640px]">
        <div data-media className="absolute inset-0 will-change-transform">
          {/* John: the people behind the brand go here, since part of what APi sells is the relationship */}
          <div data-wf-graphic="Video: the APi team at work in Branford" className="absolute inset-0 bg-ink" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0.7)_0%,rgba(2,14,29,0.15)_38%,rgba(2,14,29,0)_60%,rgba(2,14,29,0.55)_100%)]" />

        <h2 id="sample-heading" className="relative grid gap-2 p-6 font-[inherit] md:grid-cols-2 md:gap-6 md:p-10">
          <span className="block overflow-hidden">
            <span data-rise className="display block text-[clamp(2.125rem,0.9rem+4.4vw,6rem)] uppercase leading-[0.92] tracking-[-0.035em]">
              From your first sample
            </span>
          </span>
          <span className="block overflow-hidden text-right">
            <span data-rise className="display block text-[clamp(2.125rem,0.9rem+4.4vw,6rem)] uppercase leading-[0.92] tracking-[-0.035em]">
              to full production.
            </span>
          </span>
        </h2>

        <Link
          data-bar
          href={pages.spec.href}
          className="group absolute inset-x-6 bottom-6 flex items-center justify-between gap-4 bg-white p-4 pl-5 text-ink md:inset-x-auto md:bottom-10 md:left-10 md:w-[30rem] md:p-5 md:pl-7"
        >
          <span>
            <span className="block font-mono text-[0.875rem] uppercase tracking-[0.08em] md:text-[1rem]">{primaryCta.label}</span>
            <span className="mt-1 block text-[0.875rem] leading-[1.35] text-muted-foreground">Samples in 2 days.</span>
          </span>
          <span className="grid size-12 shrink-0 place-items-center bg-brand text-white transition-colors group-hover:bg-ink md:size-14">
            <ArrowRight aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
        </Link>
      </div>
    </section>
  );
}
