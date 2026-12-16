"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/* Every swap keeps the longest word laid out invisibly, so the line never jumps. */
function Slot({ words, children, className }: { words: string[]; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-grid align-bottom text-primary", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">{w}</span>
      ))}
      <span aria-hidden className="col-start-1 row-start-1 whitespace-nowrap">{children}</span>
    </span>
  );
}

function useIndex(n: number, ms = 2600) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => window.clearInterval(t);
  }, [n, ms, reduce]);
  return i;
}

const ease = [0.16, 1, 0.3, 1] as const;

/*
 * A: the word rolls up out of a mask and the next one rises in behind it.
 * Every word stays mounted in the same grid cell and only its transform
 * changes, so nothing is added or removed and the page never shifts.
 */
export function SwapRoll({ words, className }: { words: string[]; className?: string }) {
  const i = useIndex(words.length);
  const prev = (i - 1 + words.length) % words.length;
  return (
    <span className={cn("relative inline-grid overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom text-primary", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w, n) => (
        <span
          key={w}
          aria-hidden
          className="col-start-1 row-start-1 whitespace-nowrap transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
          style={{ transform: n === i ? "translateY(0)" : n === prev ? "translateY(-130%)" : "translateY(130%)", opacity: n === i ? 1 : 0, transitionProperty: "transform, opacity", transitionDuration: n === i || n === prev ? undefined : "0s" }}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

/* B: a soft crossfade with a little blur, the calmest of the six */
export function SwapBlur({ words }: { words: string[] }) {
  const i = useIndex(words.length);
  return (
    <Slot words={words}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span key={i} className="inline-block" initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(10px)" }} transition={{ duration: 0.6, ease }}>
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </Slot>
  );
}

/* C: letters rise one after another, like the word being set */
export function SwapStagger({ words }: { words: string[] }) {
  const i = useIndex(words.length, 2800);
  return (
    <Slot words={words} className="overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span key={i} className="inline-block" exit={{ opacity: 0, transition: { duration: 0.2 } }}>
          {[...words[i]].map((c, n) => (
            <motion.span key={n} className="inline-block whitespace-pre" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.55, ease, delay: n * 0.025 }}>
              {c}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </Slot>
  );
}

/* D: a solid blue bar sweeps across, covering the old word and uncovering the new one, like film running through */
export function SwapWipe({ words }: { words: string[] }) {
  const i = useIndex(words.length, 2800);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const z = window.setTimeout(() => setPhase("in"), 0);
    const a = window.setTimeout(() => {
      setShown(i);
      setPhase("out");
    }, 400);
    const b = window.setTimeout(() => setPhase("idle"), 780);
    return () => {
      window.clearTimeout(z);
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [i]);
  return (
    <Slot words={words}>
      <span className="relative inline-block">
        {words[shown]}
        <span
          aria-hidden
          className="absolute inset-y-[0.08em] left-0 right-0 bg-primary transition-transform duration-[380ms] ease-[cubic-bezier(0.7,0,0.3,1)]"
          style={{ transform: phase === "in" ? "scaleX(1)" : "scaleX(0)", transformOrigin: phase === "out" ? "right" : "left" }}
        />
      </span>
    </Slot>
  );
}

/* E: split flap, each letter flips down like a departures board */
export function SwapFlap({ words }: { words: string[] }) {
  const i = useIndex(words.length, 3000);
  return (
    <Slot words={words} className="[perspective:600px]">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span key={i} className="inline-block" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
          {[...words[i]].map((c, n) => (
            <motion.span key={n} className="inline-block whitespace-pre [transform-origin:50%_0%]" initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ duration: 0.45, ease, delay: n * 0.035 }}>
              {c}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </Slot>
  );
}

/* F: the letters scramble through random characters and settle into the word, like a readout locking on */
export function SwapDecode({ words }: { words: string[] }) {
  const i = useIndex(words.length, 3000);
  const [text, setText] = useState(words[0]);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const target = words[i];
    const chars = "abcdefghijklmnopqrstuvwxyz";
    let f = 0;
    const t = window.setInterval(() => {
      f += 1;
      const done = Math.floor(f / 2);
      setText([...target].map((c, n) => (n < done || c === " " ? c : chars[Math.floor(Math.random() * chars.length)])).join(""));
      if (done >= target.length) window.clearInterval(t);
    }, 32);
    return () => window.clearInterval(t);
  }, [i, words, reduce]);
  return <Slot words={words}>{text}</Slot>;
}
