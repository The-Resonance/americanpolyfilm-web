"use client";

import { useReducedMotion } from "motion/react";
import { IsoPanel } from "./iso-panel";
import { IsoBox } from "./iso-box";
import { IsoCyl } from "./iso-cyl";
import { iso, line, onDial, poly, ring, type P3 } from "./iso";

/* Gauge face sits on the y = 84 plane, facing the viewer's lower left. */
const G: P3 = [78, 84, 95];
const GR = 26;
const val = (v: number) => 225 - v * 2.7;

function dialTicks() {
  const parts: string[] = [];
  for (let v = 0; v <= 100; v += 5) {
    const major = v % 10 === 0;
    parts.push(line(onDial(G, GR - (major ? 6 : 4), val(v), "xz"), onDial(G, GR - 2, val(v), "xz")));
  }
  return parts.join("");
}

const needle = (v: number) => line(onDial(G, 4, val(v) + 180, "xz"), onDial(G, GR - 5, val(v), "xz"));

function screw(c: P3, r = 2.6) {
  const [x, y] = iso(c);
  return (
    <g key={c.join()}>
      <path d={poly(ring(c, r, "xy", 20))} className="iso-left iso-stroke" />
      <path d={`M${x - 1.6} ${y + 0.6}L${x + 1.6} ${y - 0.6}`} className="iso-thin" />
    </g>
  );
}

function knurl(c: P3, r: number, h: number) {
  const parts: string[] = [];
  for (let a = -36; a <= 126; a += 12) {
    const rad = (a * Math.PI) / 180;
    const p: P3 = [c[0] + Math.cos(rad) * r, c[1] + Math.sin(rad) * r, c[2]];
    parts.push(line(p, [p[0], p[1], p[2] + h]));
  }
  return parts.join("");
}

/**
 * A Shore A durometer on its test stand, drawn from a real one: leveling
 * feet, a glass platen, a round column with a rack, the carriage and lever,
 * and the dial gauge. The gauge drops onto the film and the needle swings.
 */
export function DurometerScene({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const rest = needle(0);
  const hit = needle(84);
  return (
    <IsoPanel
      id="durometer"
      title="Shore A durometer"
      sub="The flexible end of the scale"
      label="A Shore A durometer on its test stand. The gauge lowers onto a TPU film sample and the needle swings up the scale."
      viewBox="-165 -195 400 390"
      className={className}
    >
      {/* Leveling feet, back ones first */}
      {([[16, 16], [184, 16], [16, 134], [184, 134]] as const).map(([x, y]) => (
        <g key={`f${x}${y}`}>
          <IsoCyl axis="z" at={[x, y, 0]} r={9} len={4} />
          <IsoCyl axis="z" at={[x, y, 4]} r={4} len={8} />
        </g>
      ))}
      {/* Base plate with a chamfer line and corner screws */}
      <IsoBox at={[0, 0, 12]} size={[200, 150, 14]} />
      <path d={poly([[5, 5, 26], [195, 5, 26], [195, 145, 26], [5, 145, 26]])} className="iso-thin" />
      {([[12, 12], [188, 12], [12, 138], [188, 138]] as const).map(([x, y]) => screw([x, y, 26]))}
      {/* Glass platen on four standoffs, with two glints */}
      <IsoBox at={[26, 34, 26]} size={[104, 92, 5]} className="iso-glass" />
      <path d={line([40, 40, 31], [60, 120, 31]) + line([52, 40, 31], [66, 96, 31])} className="iso-thin" />
      {([[32, 40], [124, 40], [32, 120], [124, 120]] as const).map(([x, y]) => screw([x, y, 31], 2.2))}
      {/* Film sample, with the dent the pin leaves */}
      <IsoBox at={[42, 46, 31]} size={[74, 68, 1.4]} accent />
      <path d={poly(ring([78, 77, 32.4], 9, "xy"))} className="iso-dent" />
      {/* Column: collar, shaft, cap, rack */}
      <IsoCyl axis="z" at={[160, 75, 26]} r={17} len={10} />
      <IsoCyl axis="z" at={[160, 75, 36]} r={11} len={196} />
      <IsoCyl axis="z" at={[160, 75, 232]} r={13} len={5} />
      <IsoBox at={[145, 70, 46]} size={[4, 10, 176]} />
      <path d={Array.from({ length: 34 }, (_, i) => line([145, 80, 50 + i * 5], [149, 80, 50 + i * 5])).join("")} className="iso-thin" />

      <g className="iso-drop">
        {/* Carriage on the column, pinion and lever */}
        <IsoBox at={[136, 56, 122]} size={[44, 38, 42]} />
        <path d={line([140, 94, 130], [176, 94, 130]) + line([140, 94, 156], [176, 94, 156])} className="iso-thin" />
        {screw([170, 66, 164], 2)}
        <IsoCyl axis="x" at={[180, 75, 143]} r={10} len={7} />
        <path d={line([187, 75, 143], [226, 75, 184])} className="iso-stroke" style={{ strokeWidth: 2.6 }} />
        <IsoCyl axis="x" at={[224, 75, 182]} r={5.5} len={22} />
        {/* Arm out to the gauge, knurled top knob */}
        <IsoBox at={[70, 64, 122]} size={[68, 20, 16]} />
        <IsoCyl axis="z" at={[80, 74, 138]} r={5} len={6} />
        <IsoCyl axis="z" at={[80, 74, 144]} r={13} len={9} />
        <path d={knurl([80, 74, 144], 13, 9)} className="iso-thin" />
        {/* The gauge: case, bezel, face, ticks, needle */}
        <IsoCyl axis="y" at={[G[0], 66, G[2]]} r={GR + 4} len={14} />
        <path d={poly(ring([G[0], 84, G[2]], GR + 1, "xz"))} className="iso-hole iso-stroke" />
        <path d={poly(ring([G[0], 84, G[2]], GR - 1.5, "xz"))} className="iso-thin" />
        <path d={dialTicks()} className="iso-stroke [stroke-width:.7]" />
        {[0, 20, 40, 60, 80, 100].map((v) => {
          const [x, y] = iso(onDial(G, GR - 11, val(v), "xz"));
          return (
            <text key={v} x={x} y={y + 2} textAnchor="middle" className="iso-label" style={{ fontSize: 5.5, letterSpacing: 0 }}>
              {v}
            </text>
          );
        })}
        <path d={rest} className="stroke-[var(--iso-accent)]" style={{ strokeWidth: 1.6, strokeLinecap: "round" }}>
          {reduce ? null : <animate attributeName="d" values={`${rest};${rest};${hit};${hit};${rest}`} keyTimes="0;0.3;0.5;0.78;1" dur="4s" repeatCount="indefinite" />}
        </path>
        <path d={poly(ring(G, 2.2, "xz", 16))} className="fill-[var(--iso-accent)]" />
        {/* Presser foot and indenter */}
        <IsoCyl axis="z" at={[78, 77, 43]} r={4} len={26} />
        <IsoCyl axis="z" at={[78, 77, 38]} r={11} len={5} />
        <path d={line([78, 77, 38], [78, 77, 32.6])} className="stroke-[var(--iso-accent)]" style={{ strokeWidth: 1.4 }} />
      </g>
    </IsoPanel>
  );
}
