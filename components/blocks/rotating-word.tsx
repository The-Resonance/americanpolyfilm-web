"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * One word or phrase in a headline that cycles through a list. Every option
 * sits in the same grid cell, invisible, so the line keeps the size of the
 * longest one and nothing around it jumps. Only the current one shows, rising
 * in from below. Screen readers get the whole list once, as plain text.
 * With reduced motion it holds on the first option.
 */
export function RotatingWord({ words, interval = 2400, className, index }: { words: string[]; interval?: number; className?: string; index?: number }) {
  const [own, setI] = useState(0);
  const i = index ?? own;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !inView || index !== undefined) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(t);
  }, [reduce, inView, interval, words.length, index]);

  return (
    <span ref={ref} className={cn("relative -mb-[0.12em] inline-grid overflow-hidden pb-[0.12em] align-bottom", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={words[i]}
          aria-hidden
          className="col-start-1 row-start-1"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
