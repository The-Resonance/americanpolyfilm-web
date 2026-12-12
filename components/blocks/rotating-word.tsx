"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Cycles through a list of phrases. Every phrase is laid into the same grid
 * cell invisibly, so the line keeps the size of the longest one and the page
 * never jumps. Screen readers get the full list once, not the animation.
 */
export function RotatingWord({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(t);
  }, [reduce, interval, words.length]);

  return (
    <span className="relative inline-grid align-top sm:whitespace-nowrap">
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <span aria-hidden className="col-start-1 row-start-1 overflow-hidden pb-[0.08em]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={words[i]}
            className="block text-primary"
            initial={{ y: "70%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-60%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {words[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
