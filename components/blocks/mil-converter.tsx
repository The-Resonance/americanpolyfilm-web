"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { IsoBox } from "@/components/illustrations/iso-box";
import { iso, line, poly, type P3 } from "@/components/illustrations/iso";

const PRESETS = [1, 5, 10, 20, 40];
const W = 120;
const D = 78;
const thick = (mil: number) => 1.5 + mil * 1.35;

function fmt(n: number, d: number) {
  return String(Number(n.toFixed(d)));
}

function arrow(a: P3, b: P3, s = 3.5) {
  const [ax, ay] = iso(a);
  const [bx, by] = iso(b);
  const t = Math.atan2(by - ay, bx - ax);
  const h = (k: number) => `${bx - s * Math.cos(t + k)} ${by - s * Math.sin(t + k)}`;
  return `M${ax} ${ay}L${bx} ${by}M${h(0.5)}L${bx} ${by}L${h(-0.5)}`;
}

/**
 * Mil to millimeter converter that runs itself: in view, it steps through the
 * common gauges on its own, the film slab growing to scale against the 40 mil
 * ceiling and the numbers counting with it. Tap a gauge to stop on it; it
 * picks up again after a few quiet seconds.
 */
export function MilConverter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const [target, setTarget] = useState(10);
  const [shown, setShown] = useState(10);
  const skip = useRef(0);
  const from = useRef(10);

  /* Step through the presets while visible, unless someone just tapped one */
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => {
      if (skip.current > 0) {
        skip.current -= 1;
        return;
      }
      setTarget((cur) => PRESETS[(PRESETS.indexOf(cur) + 1) % PRESETS.length] ?? PRESETS[0]);
    }, 2400);
    return () => clearInterval(id);
  }, [inView, reduce]);

  /* Ease the number and the slab toward the target */
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const k = reduce ? 1 : Math.min(1, (now - start) / 800);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const v = a + (target - a) * e;
      from.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduce]);

  const pick = (p: number) => {
    skip.current = 3;
    setTarget(p);
  };

  const h = thick(shown);
  const hMax = thick(40);
  const mil = Math.round(shown * 10) / 10;
  const ghost = [
    poly([[0, 0, hMax], [W, 0, hMax], [W, D, hMax], [0, D, hMax]]),
    line([W, D, 0], [W, D, hMax]),
    line([0, D, 0], [0, D, hMax]),
    line([W, 0, 0], [W, 0, hMax]),
  ].join("");

  return (
    <div ref={ref} className="iso grid border border-ink-line text-[var(--iso-text)] md:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col justify-between gap-8 p-5 md:p-8">
        <p className="font-mono text-[0.6875rem] uppercase leading-[1.75] tracking-[0.1em]">
          <span className="block">Gauge converter</span>
          <span className="block text-[var(--iso-muted)]">Mil to millimeters</span>
        </p>
        <div aria-live="polite">
          <p className="num display text-[clamp(3rem,2.2rem+3vw,4.75rem)] leading-none tracking-[-0.03em]">
            {fmt(mil, 1)}
            <span className="ml-2 font-mono text-[1rem] tracking-normal text-[var(--iso-muted)]">mil</span>
          </p>
          <p className="num mt-4 font-mono text-[0.9375rem] text-[var(--iso-muted)]">
            = {fmt(shown * 0.0254, 3)} mm · {fmt(shown * 25.4, 0)} µm
          </p>
        </div>
        <div className="flex gap-1.5" role="group" aria-label="Common gauges">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => pick(p)}
              aria-pressed={target === p}
              className={cn(
                "num h-9 min-w-11 border px-2 font-mono text-[0.75rem] transition-colors duration-300",
                target === p ? "border-[var(--iso-text)] bg-[var(--iso-text)] text-[var(--iso-bg)]" : "border-[var(--iso-faint)] text-[var(--iso-muted)] hover:border-[var(--iso-text)] hover:text-[var(--iso-text)]",
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="relative flex items-center justify-center px-6 pb-8 md:px-8 md:py-10">
        <svg viewBox="-78 -78 222 200" className="w-full max-w-[26rem]" fill="none" aria-hidden>
          <path d={ghost} className="iso-thin" style={{ strokeDasharray: "2 2.5" }} />
          <IsoBox at={[0, 0, 0]} size={[W, D, h]} accent />
          <path d={arrow([W + 10, D, h + 16], [W + 10, D, h + 1]) + arrow([W + 10, D, -16], [W + 10, D, -1])} className="iso-accent-stroke" />
          <path d={line([W, D, h], [W + 14, D, h]) + line([W, D, 0], [W + 14, D, 0])} className="iso-thin" />
          {(() => {
            const [x, y] = iso([0, 0, hMax]);
            return (
              <text x={x - 4} y={y - 6} textAnchor="end" className="iso-label">
                40 MIL
              </text>
            );
          })()}
        </svg>
      </div>
    </div>
  );
}
