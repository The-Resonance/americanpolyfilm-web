"use client";

import { useReducedMotion } from "motion/react";
import { IsoPanel } from "./iso-panel";
import { IsoBox } from "./iso-box";
import { IsoCyl } from "./iso-cyl";
import { iso, line, onDial, poly, ring, type P3 } from "./iso";

const W = 200;
const R = 58;
const Z = 92;
const T = 50; /* table top */
const F = 150; /* table front edge */

/** An A-frame stand in the y-z plane, its visible face at x0 + 12. */
function Stand({ x0 }: { x0: number }) {
  const outer = (x: number): P3[] => [[x, -46, 0], [x, 46, 0], [x, 12, Z - 14], [x, -12, Z - 14]];
  const inner = (x: number): P3[] => [[x, -28, 10], [x, 28, 10], [x, 0, Z - 38]];
  const face = (x: number) => `${poly(outer(x))}${poly(inner(x))}`;
  return (
    <g>
      <path d={face(x0)} fillRule="evenodd" className="iso-left iso-stroke" />
      <path d={line([x0, 12, Z - 14], [x0 + 12, 12, Z - 14]) + line([x0, 46, 0], [x0 + 12, 46, 0]) + line([x0, -12, Z - 14], [x0 + 12, -12, Z - 14])} className="iso-stroke" />
      <path d={poly([[x0, 12, Z - 14], [x0 + 12, 12, Z - 14], [x0 + 12, 46, 0], [x0, 46, 0]])} className="iso-right iso-stroke" />
      <path d={face(x0 + 12)} fillRule="evenodd" className="iso-right iso-stroke" />
      <IsoBox at={[x0 - 3, 36, 0]} size={[18, 18, 3]} />
      <IsoBox at={[x0 - 3, -54, 0]} size={[18, 18, 3]} />
      <IsoBox at={[x0 - 2, -16, Z - 14]} size={[16, 32, 6]} />
      <IsoCyl axis="x" at={[x0 - 2, 0, Z]} r={13} len={16} />
    </g>
  );
}

function spinFrame(deg: number) {
  const c: P3 = [W + 0.2, 0, Z];
  const parts: string[] = [];
  for (const k of [0, 120, 240]) parts.push(line(onDial(c, 30, deg + k, "yz"), onDial(c, 52, deg + k, "yz")));
  parts.push(line(onDial(c, 20, deg + 60, "yz"), onDial(c, 25, deg + 60, "yz")));
  return parts.join("");
}

/**
 * A wound roll of TPU film on its stands, drawn from a real unwind stand:
 * A-frames, bearing blocks, the shaft and core, the sheet running out across
 * a table, with its width and a magnified edge for gauge.
 */
export function RollScene({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const frames = Array.from({ length: 25 }, (_, i) => spinFrame(-i * 15));
  const [ex, ey] = iso([W * 0.72, F, T + 1]);
  const mx = ex + 70;
  const my = ey + 52;
  const [d0x, d0y] = iso([0, F + 16, T]);
  const [d1x, d1y] = iso([W, F + 16, T]);
  return (
    <IsoPanel
      id="roll"
      title="Roll of TPU film"
      sub="Width and gauge"
      label="A roll of TPU film turning on its unwind stand, the sheet running out across a table, marked up to 100 inches wide and 1 to 40 mil thick."
      viewBox="-250 -171 516 363"
      className={className}
    >
      <defs>
        <clipPath id="roll-lens">
          <circle cx={mx} cy={my} r={30} />
        </clipPath>
      </defs>
      <Stand x0={-34} />
      <IsoBox at={[-34, -4, 0]} size={[W + 68, 8, 6]} />
      <IsoCyl axis="x" at={[-46, 0, Z]} r={6} len={W + 92} />
      {/* The roll: translucent body, wound layers on the end */}
      <IsoCyl axis="x" at={[0, 0, Z]} r={R} len={W} />
      {[26, 31, 36, 41, 46, 51, 55].map((r) => (
        <path key={r} d={poly(ring([W, 0, Z], r, "yz"))} className="iso-thin" />
      ))}
      <path d={poly(ring([W, 0, Z], 20, "yz"))} className="iso-hole iso-stroke" />
      <IsoCyl axis="x" at={[W - 1, 0, Z]} r={6} len={10} />
      <path d={frames[0]} className="stroke-[var(--iso-accent)] [stroke-width:1.2] [stroke-linecap:round]">
        {reduce ? null : <animate attributeName="d" values={frames.join(";")} dur="6s" repeatCount="indefinite" />}
      </path>
      {/* Table: legs, rail, top */}
      {([[4, 68], [W - 9, 68], [4, F - 9], [W - 9, F - 9]] as const).map(([x, y]) => (
        <g key={`${x}${y}`}>
          <IsoBox at={[x, y, 4]} size={[5, 5, T - 8]} />
          <IsoCyl axis="z" at={[x + 2.5, y + 2.5, 0]} r={5} len={4} />
        </g>
      ))}
      <IsoBox at={[9, F - 8, 14]} size={[W - 18, 3, 4]} />
      <IsoBox at={[0, 64, T - 4]} size={[W, F - 64, 4]} />
      {/* The sheet running off the roll */}
      <IsoBox at={[0, 40, T]} size={[W, F - 40, 1]} accent />
      {[0.25, 0.5, 0.75].map((k) => (
        <path key={k} d={line([W * k, 70, T + 1.2], [W * k, F - 6, T + 1.2])} className="iso-flow" />
      ))}
      <Stand x0={W + 22} />
      <IsoCyl axis="x" at={[W + 36, 0, Z]} r={6} len={10} />
      {/* Width */}
      <path d={line([0, F + 6, T], [0, F + 22, T]) + line([W, F + 6, T], [W, F + 22, T])} className="iso-thin" />
      <path d={`M${d0x} ${d0y}L${d1x} ${d1y}`} className="iso-stroke" />
      <text x={d0x - 8} y={d0y + 4} textAnchor="end" className="iso-label">UP TO 100 IN</text>
      {/* Gauge, magnified */}
      <circle cx={ex} cy={ey} r={2} className="fill-[var(--iso-accent)]" />
      <path d={`M${ex} ${ey}L${mx - 21} ${my - 21}`} className="iso-thin" />
      <circle cx={mx} cy={my} r={30} className="iso-hole iso-stroke" />
      <g clipPath="url(#roll-lens)">
        <path d={`M${mx - 40} ${my - 3}L${mx + 40} ${my - 3}L${mx + 40} ${my + 3}L${mx - 40} ${my + 3}Z`} className="iso-solid-accent iso-top stroke-[var(--iso-accent)] [stroke-width:.8]" />
        <path d={`M${mx + 4} ${my - 22}V${my - 6}M${mx + 4} ${my + 22}V${my + 6}`} className="iso-stroke" />
        <path d={`M${mx + 1.5} ${my - 9}L${mx + 4} ${my - 5}L${mx + 6.5} ${my - 9}M${mx + 1.5} ${my + 9}L${mx + 4} ${my + 5}L${mx + 6.5} ${my + 9}`} className="iso-stroke" />
      </g>
      <text x={mx + 40} y={my + 3.5} className="iso-label iso-label-accent">1 TO 40 MIL</text>
    </IsoPanel>
  );
}
