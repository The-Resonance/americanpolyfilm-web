"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const CX = 160;
const CY = 168;
const R = 128;

/** Value on the Shore A scale (0 to 100) to a point on the dial's arc. */
function point(v: number, r = R) {
  const a = ((180 - v * 1.8) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY - r * Math.sin(a)] as const;
}

/** Needle angle: drawn pointing straight up at 50, so rotate by the offset. */
const angle = (v: number) => (v - 50) * 1.8;

function ticks() {
  const parts: string[] = [];
  for (let v = 0; v <= 100; v += 5) {
    const major = v % 25 === 0;
    const [x1, y1] = point(v, 110);
    const [x2, y2] = point(v, major ? 98 : 104);
    parts.push(`M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`);
  }
  return parts.join("");
}

/**
 * Element 11, the durometer dial. Shore A as a dial with APi's 70 to 95 band.
 * In view, the needle sweeps the band once, then rests in the middle of it.
 * Reduced motion shows the resting needle.
 */
export function DurometerDial({ tone = "paper", className }: { tone?: "paper" | "ink"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [b0x, b0y] = point(70);
  const [b1x, b1y] = point(95);
  const onInk = tone === "ink";
  const rest = angle(82.5);

  return (
    <div ref={ref} className={cn("grid gap-8 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] sm:items-end", className)}>
      <svg viewBox="-24 0 368 196" className="block h-auto w-full max-w-[420px]" role="img" aria-label="Shore A dial. We work on the Shore A scale.">
        <path d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}`} fill="none" strokeWidth="2" className={onInk ? "stroke-ink-line" : "stroke-border"} />
        <path d={`M${b0x} ${b0y}A${R} ${R} 0 0 1 ${b1x} ${b1y}`} fill="none" strokeWidth="10" className="stroke-brand" />
        <path d={ticks()} strokeWidth="1.25" className={onInk ? "stroke-ink-muted" : "stroke-foreground/55"} />
        {[
          [0, "end", CX - R - 12, CY + 4],
          [50, "middle", CX, CY - R - 14],
        ].map(([v, anchor, x, y]) => (
          <text key={v} x={x} y={y} textAnchor={anchor as "end"} className={cn("num font-mono text-[12px]", onInk ? "fill-ink-muted" : "fill-muted-foreground")}>
            {v}
          </text>
        ))}
        {[70, 95].map((v) => {
          const [x, y] = point(v, R + 18);
          return (
            <text key={v} x={x + (v === 95 ? 4 : 0)} y={y + (v === 95 ? 0 : 4)} textAnchor="start" className="num fill-brand font-mono text-[12px] font-medium">
              {v}
            </text>
          );
        })}
        <motion.g
          style={{ transformOrigin: `${CX}px ${CY}px`, transformBox: "view-box" }}
          initial={{ rotate: reduce ? rest : angle(0) }}
          animate={inView ? { rotate: reduce ? rest : [angle(0), angle(70), angle(95), rest] } : undefined}
          transition={{ duration: 2.2, times: [0, 0.45, 0.75, 1], ease: [0.2, 0.7, 0.2, 1] }}
        >
          <path d={`M${CX - 3} ${CY}L${CX} ${CY - 102}L${CX + 3} ${CY}Z`} className={onInk ? "fill-ink-foreground" : "fill-foreground"} />
          <circle cx={CX} cy={CY} r="7" className={onInk ? "fill-ink-foreground" : "fill-foreground"} />
        </motion.g>
        <text x={CX} y={CY - 40} textAnchor="middle" className={cn("label text-[11px]", onInk ? "fill-ink-muted" : "fill-muted-foreground")}>
          Shore A
        </text>
      </svg>
      <dl className={cn("grid gap-5 text-[0.875rem] leading-[1.55]", onInk ? "text-ink-muted" : "text-muted-foreground")}>
        <div className="grid grid-cols-[3rem_1fr] gap-3">
          <dt className="num font-mono text-primary">70</dt>
          <dd>Softer. The lower end feels soft against skin.</dd>
        </div>
        <div className="grid grid-cols-[3rem_1fr] gap-3">
          <dt className="num font-mono text-primary">95</dt>
          <dd>Tougher, with more puncture, abrasion and chemical resistance.</dd>
        </div>
        <div className="grid grid-cols-[3rem_1fr] gap-3">
          <dt className={cn("num font-mono", onInk ? "text-ink-foreground" : "text-foreground")}>D</dt>
          <dd>Past 95 the scale switches to Shore D. We don&apos;t make Shore D film.</dd>
        </div>
      </dl>
    </div>
  );
}
