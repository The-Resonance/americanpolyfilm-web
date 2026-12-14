"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/*
 * A word that types itself out, holds, erases and types the next one, with a
 * block cursor, between brackets. The longest word is laid out invisibly so the
 * brackets and the line never move. Screen readers get the list once.
 */
export function TypeWord({ words, className }: { words: string[]; className?: string }) {
  const [w, setW] = useState(0);
  const [n, setN] = useState(words[0].length);
  const [del, setDel] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const word = words[w];

  useEffect(() => {
    if (reduce || !inView) return;
    const full = n === word.length;
    const t = window.setTimeout(
      () => {
        if (!del && full) setDel(true);
        else if (del && n === 0) {
          setDel(false);
          setW((x) => (x + 1) % words.length);
        } else setN((x) => x + (del ? -1 : 1));
      },
      !del && full ? 1700 : del ? 28 : 60,
    );
    return () => window.clearTimeout(t);
  }, [n, del, word, words.length, reduce, inView]);

  return (
    <span ref={ref} className={cn("inline-flex items-baseline whitespace-nowrap text-primary", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>[&nbsp;</span>
      <span aria-hidden className="inline-grid">
        {words.map((x) => (
          <span key={x} className="invisible col-start-1 row-start-1">{x}</span>
        ))}
        <span className="col-start-1 row-start-1">
          {word.slice(0, n)}
          <span className="ml-[0.04em] inline-block h-[0.82em] w-[0.42em] translate-y-[0.1em] animate-[blink_1.1s_linear_infinite] bg-primary" />
        </span>
      </span>
      <span aria-hidden>&nbsp;]</span>
    </span>
  );
}
