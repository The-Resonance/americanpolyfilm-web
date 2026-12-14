import type { ReactNode } from "react";
import { IsoBox } from "./iso-box";
import { IsoCyl } from "./iso-cyl";
import { iso, line, onDial, poly, ring, type P3 } from "./iso";

/* Small isometric drawings, one idea each, shared by cards, spec rows and the menu. */

const sheetTop = (x: number, y: number, z: number, w: number, d: number): P3[] => [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]];

function Roll({ at, r = 16, len = 56 }: { at: P3; r?: number; len?: number }) {
  return (
    <g>
      <IsoCyl axis="x" at={at} r={r} len={len} />
      {[r * 0.45, r * 0.7].map((k) => (
        <path key={k} d={poly(ring([at[0] + len, at[1], at[2]], k, "yz", 32))} className="iso-thin" />
      ))}
      <path d={poly(ring([at[0] + len, at[1], at[2]], r * 0.28, "yz", 24))} className="iso-hole iso-stroke" />
    </g>
  );
}

function dots(pts: [number, number][], z: number, r: number, accentEvery = 0) {
  return pts.map(([x, y], i) => (
    <path key={`${x}-${y}`} d={poly(ring([x, y, z], r, "xy", 14))} className={accentEvery && i % accentEvery === 0 ? "fill-[var(--iso-accent)]" : "fill-[var(--iso-line)]"} />
  ));
}

const scatter: [number, number][] = [[10, 8], [24, 14], [40, 6], [56, 12], [14, 26], [32, 30], [50, 26], [62, 34], [8, 40], [26, 44], [44, 42], [58, 48]];

export const glyphs: Record<string, ReactNode> = {
  roll: (
    <g>
      <IsoBox at={[0, 14, 0]} size={[56, 44, 1]} accent />
      <Roll at={[0, 0, 17]} />
    </g>
  ),
  rolls: (
    <g>
      <Roll at={[0, 0, 15]} r={14} len={50} />
      <Roll at={[0, 30, 15]} r={14} len={50} />
      <Roll at={[0, 15, 40]} r={14} len={50} />
    </g>
  ),
  dial: (
    <g>
      <IsoCyl axis="y" at={[30, 0, 30]} r={28} len={10} />
      <path d={Array.from({ length: 11 }, (_, i) => line(onDial([30, 10, 30], 20, 225 - i * 27, "xz"), onDial([30, 10, 30], 25, 225 - i * 27, "xz"))).join("")} className="iso-stroke" />
      <path d={line([30, 10, 30], onDial([30, 10, 30], 18, 0, "xz"))} className="stroke-[var(--iso-accent)]" style={{ strokeWidth: 2, strokeLinecap: "round" }} />
    </g>
  ),
  gauge: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[64, 40, 12]} accent />
      <path d={line([64, 20, 26], [64, 20, 14]) + line([64, 20, -14], [64, 20, -2])} className="iso-stroke" />
      <path d={line([64, 17, 17], [64, 20, 13], [64, 23, 17]) + line([64, 17, -5], [64, 20, -1], [64, 23, -5])} className="iso-stroke" />
    </g>
  ),
  width: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[76, 40, 1.5]} accent />
      <path d={line([0, 50, 0], [76, 50, 0]) + line([0, 45, 0], [0, 55, 0]) + line([76, 45, 0], [76, 55, 0])} className="iso-stroke" />
    </g>
  ),
  gloss: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[64, 48, 3]} accent />
      <path d={line([12, 6, 3], [22, 40, 3]) + line([22, 6, 3], [28, 26, 3])} className="stroke-[var(--iso-text)]" style={{ strokeWidth: 1.2, strokeLinecap: "round" }} />
    </g>
  ),
  matte: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[64, 48, 3]} />
      {dots(Array.from({ length: 48 }, (_, i) => [5 + (i % 8) * 8, 5 + Math.floor(i / 8) * 7.5] as [number, number]), 3.1, 0.7)}
    </g>
  ),
  additives: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[70, 56, 4]} accent />
      {dots(scatter, 4.1, 2.2, 3)}
    </g>
  ),
  pellets: (
    <g>
      {([[0, 0], [16, 4], [6, 18], [24, 20], [34, 6], [14, 34], [32, 34], [44, 22]] as const).map(([x, y]) => (
        <IsoCyl key={`${x}${y}`} axis="z" at={[x, y, 0]} r={5} len={6} />
      ))}
    </g>
  ),
  uv: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[64, 48, 3]} accent />
      <path d={poly(ring([32, 24, 60], 9, "xy", 32))} className="iso-top iso-stroke" />
      <path d={[0, 60, 120, 180, 240, 300].map((a) => { const r = (a * Math.PI) / 180; return line([32 + Math.cos(r) * 13, 24 + Math.sin(r) * 13, 60], [32 + Math.cos(r) * 19, 24 + Math.sin(r) * 19, 60]); }).join("") + line([32, 24, 48], [32, 24, 8])} className="iso-stroke" />
      <path d={line([32, 24, 46], [32, 24, 6])} className="iso-flow" />
    </g>
  ),
  moisture: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[64, 48, 3]} accent />
      {([[18, 14, 24], [42, 20, 36], [30, 34, 16]] as const).map(([x, y, z]) => {
        const [sx, sy] = iso([x, y, z]);
        return <path key={`${x}`} d={`M${sx} ${sy - 9}C${sx + 6} ${sy - 1} ${sx + 5} ${sy + 5} ${sx} ${sy + 5}C${sx - 5} ${sy + 5} ${sx - 6} ${sy - 1} ${sx} ${sy - 9}Z`} className="iso-top iso-stroke" />;
      })}
    </g>
  ),
  stretch: (
    <g>
      <IsoBox at={[10, 0, 0]} size={[50, 44, 2]} accent />
      <path d={line([60, 22, 1], [78, 22, 1]) + line([74, 18, 1], [78, 22, 1], [74, 26, 1]) + line([10, 22, 1], [-8, 22, 1]) + line([-4, 18, 1], [-8, 22, 1], [-4, 26, 1])} className="iso-stroke" />
    </g>
  ),
  document: (
    <g>
      <IsoBox at={[6, 6, 0]} size={[44, 58, 1.5]} />
      <IsoBox at={[0, 0, 6]} size={[44, 58, 1.5]} />
      <path d={[10, 16, 22, 28, 34, 40].map((y, i) => line([8, y, 7.6], [i % 3 === 2 ? 26 : 36, y, 7.6])).join("")} className="iso-thin" />
      <path d={line([8, 48, 7.6], [22, 48, 7.6])} className="stroke-[var(--iso-accent)]" style={{ strokeWidth: 1.6 }} />
    </g>
  ),
  checklist: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[46, 60, 1.5]} />
      {[10, 24, 38].map((y, i) => (
        <g key={y}>
          <path d={poly(sheetTop(6, y, 1.6, 7, 7))} className="iso-stroke" />
          {i < 2 ? <path d={line([7, y + 4, 1.7], [9, y + 6, 1.7], [13, y + 1, 1.7])} className="stroke-[var(--iso-accent)]" style={{ strokeWidth: 1.4 }} /> : null}
          <path d={line([18, y + 3.5, 1.6], [40, y + 3.5, 1.6])} className="iso-thin" />
        </g>
      ))}
    </g>
  ),
  seal: (
    <g>
      <IsoCyl axis="z" at={[30, 30, 0]} r={30} len={5} />
      <path d={poly(ring([30, 30, 5.1], 23, "xy", 40))} className="iso-thin" />
      <path d={line([20, 30, 5.2], [27, 38, 5.2], [42, 20, 5.2])} className="stroke-[var(--iso-accent)]" style={{ strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }} />
    </g>
  ),
  plant: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[70, 44, 22]} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={poly([[i * 23, 0, 22], [i * 23 + 23, 0, 22], [i * 23 + 23, 0, 34], [i * 23, 0, 22]])} className="iso-right iso-stroke" />
      ))}
      <path d={line([0, 0, 22], [0, 44, 22])} className="iso-stroke" />
      <IsoCyl axis="z" at={[58, 30, 22]} r={4} len={26} />
      {[8, 22, 36, 50].map((x) => (
        <path key={x} d={line([x, 44, 6], [x + 8, 44, 6], [x + 8, 44, 14], [x, 44, 14], [x, 44, 6])} className="iso-thin" />
      ))}
    </g>
  ),
  pin: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[64, 50, 2]} />
      <path d={poly(ring([32, 25, 2.1], 8, "xy", 28))} className="iso-dent" style={{ opacity: 1, animation: "none" }} />
      <path d={line([32, 25, 2], [32, 25, 30])} className="iso-stroke" style={{ strokeWidth: 1.4 }} />
      {(() => {
        const [x, y] = iso([32, 25, 38]);
        return <circle cx={x} cy={y} r={8} className="fill-[var(--iso-accent)]" />;
      })()}
    </g>
  ),
  cut: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[70, 50, 2]} accent />
      <path d={poly(sheetTop(14, 10, 2.1, 42, 30))} className="stroke-[var(--iso-text)]" style={{ strokeWidth: 1, strokeDasharray: "3 3" }} />
      <IsoBox at={[20, 16, 20]} size={[30, 18, 6]} />
    </g>
  ),
  tower: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[40, 40, 10]} />
      <IsoCyl axis="z" at={[20, 20, 10]} r={13} len={70} accent />
      <IsoBox at={[-2, 12, 82]} size={[44, 16, 4]} />
      <IsoCyl axis="x" at={[-4, 16, 92]} r={4} len={48} />
      <IsoCyl axis="x" at={[-4, 24, 92]} r={4} len={48} />
    </g>
  ),
  versus: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[36, 56, 4]} />
      <IsoBox at={[46, 0, 0]} size={[36, 56, 4]} accent />
    </g>
  ),
  tag: (
    <g>
      <path d={poly([[10, 0, 0], [60, 0, 0], [60, 40, 0], [10, 40, 0], [0, 20, 0]])} className="iso-top iso-stroke" />
      <path d={poly(ring([12, 20, 0.1], 3.5, "xy", 20))} className="iso-hole iso-stroke" />
      <path d={line([22, 12, 0.1], [50, 12, 0.1]) + line([22, 20, 0.1], [44, 20, 0.1])} className="iso-thin" />
      <path d={line([22, 28, 0.1], [36, 28, 0.1])} className="stroke-[var(--iso-accent)]" style={{ strokeWidth: 1.6 }} />
    </g>
  ),
  box: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[56, 44, 34]} />
      <path d={line([28, 0, 34], [28, 44, 34], [28, 44, 22])} className="stroke-[var(--iso-accent)]" style={{ strokeWidth: 1.4 }} />
      <path d={line([56, 8, 26], [56, 20, 26]) + line([56, 8, 22], [56, 16, 22])} className="iso-thin" />
    </g>
  ),
  layers: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[60, 44, 5]} />
      <IsoBox at={[0, 0, 18]} size={[60, 44, 1.5]} accent />
      <IsoBox at={[0, 0, 32]} size={[60, 44, 5]} />
    </g>
  ),
};

export type GlyphName = keyof typeof glyphs;
