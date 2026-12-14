"use client";

import { motion } from "motion/react";

/**
 * Line glyphs for the three grades, drawn in ink on a colored tile and traced
 * in when they scroll into view. Sunlight for aliphatic (rings and rays),
 * moisture for polyether (nested drops), fuels and wear for polyester (a
 * faceted shield). One stroke weight, square caps, all on a 120 grid.
 */
const draw = {
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, margin: "-10% 0px" },
};

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinejoin: "round" as const };

function t(i: number) {
  return { duration: 1.2, delay: 0.08 * i, ease: [0.65, 0, 0.35, 1] as const };
}

export function SunGlyph() {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return `M${60 + Math.cos(a) * 36} ${60 + Math.sin(a) * 36} L${60 + Math.cos(a) * 52} ${60 + Math.sin(a) * 52}`;
  });
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="size-full">
      {[12, 21, 30].map((r, i) => (
        <motion.circle key={r} cx="60" cy="60" r={r} {...stroke} {...draw} transition={t(i)} />
      ))}
      {rays.map((d, i) => (
        <motion.path key={d} d={d} {...stroke} {...draw} transition={t(3 + i * 0.4)} />
      ))}
    </svg>
  );
}

export function DropGlyph() {
  const drop = (s: number) => {
    const h = 44 * s;
    const w = 30 * s;
    return `M60 ${60 - h} C${60 + w * 0.35} ${60 - h * 0.45} ${60 + w} ${60 - h * 0.05} ${60 + w} ${60 + h * 0.3} A${w} ${w} 0 0 1 ${60 - w} ${60 + h * 0.3} C${60 - w} ${60 - h * 0.05} ${60 - w * 0.35} ${60 - h * 0.45} 60 ${60 - h} Z`;
  };
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="size-full">
      {[1, 0.7, 0.4].map((s, i) => (
        <motion.path key={s} d={drop(s)} transform={`translate(0 ${(1 - s) * 10})`} {...stroke} {...draw} transition={t(i)} />
      ))}
      <motion.path d="M18 104 H102" {...stroke} {...draw} transition={t(3)} />
    </svg>
  );
}

export function ShieldGlyph() {
  const hex = (w: number) => `M60 12 L${60 + w} 30 L${60 + w} 78 L60 108 L${60 - w} 78 L${60 - w} 30 Z`;
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="size-full">
      {[42, 26, 10].map((w, i) => (
        <motion.path key={w} d={hex(w)} {...stroke} {...draw} transition={t(i)} />
      ))}
    </svg>
  );
}
