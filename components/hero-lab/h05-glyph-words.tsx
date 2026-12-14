"use client";

import { AnimatePresence, motion } from "motion/react";
import { IsoGlyph } from "@/components/illustrations/iso-glyph";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { HeroVideo } from "@/components/blocks/hero-video";
import { CtaRow } from "./cta-row";
import { industries, sub, words } from "./data";
import { useCycle } from "./use-cycle";

/* One blue tile between the words carries a line drawing that changes with the industry. */
export function H05GlyphWords() {
  const [i] = useCycle(industries.length);
  return (
    <div className="bg-white">
      <div className="shell grid gap-10 py-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <h1 className="display text-[clamp(2.125rem,1.1rem+4.2vw,5rem)] leading-[1.02] tracking-[-0.03em]">
            TPU film for{" "}
            <span className="glyph-tile relative inline-grid size-[0.86em] translate-y-[0.08em] place-items-center overflow-hidden bg-primary align-baseline text-white">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span key={i} className="col-start-1 row-start-1 grid size-full place-items-center" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <IsoGlyph name={industries[i].glyph} className="size-full" />
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            <RotatingWord words={words.map((w) => w + ",")} index={i} className="text-primary" />
            <span className="block">made to order in the size you&nbsp;need.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">{sub}</p>
          <CtaRow className="mt-9" />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-ink lg:col-span-4">
          <HeroVideo src="/media/film-run.mp4" poster="/media/film-run-poster.jpg" />
        </div>
      </div>
    </div>
  );
}
