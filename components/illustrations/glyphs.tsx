import type { ReactNode } from "react";
import { IsoBox } from "./iso-box";
import { IsoCyl } from "./iso-cyl";
import { iso, line, onDial, poly, ring, type P3 } from "./iso";

/*
 * Small isometric line drawings in the same family as the big animated
 * panels: flat shaded faces, hairline strokes, one blue accent each.
 */

const A = "iso-accent-stroke";
const AF = "iso-accent-fill";
const top = (x: number, y: number, z: number, w: number, d: number): P3[] => [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]];

function Sheet({ at, w, d, h = 1.5, accent }: { at: P3; w: number; d: number; h?: number; accent?: boolean }) {
  return <IsoBox at={at} size={[w, d, h]} accent={accent} />;
}

function arrow(a: P3, b: P3, s = 3.5) {
  const [ax, ay] = iso(a);
  const [bx, by] = iso(b);
  const ang = Math.atan2(by - ay, bx - ax);
  const l = (t: number) => `${bx - s * Math.cos(ang + t)} ${by - s * Math.sin(ang + t)}`;
  return `M${ax} ${ay}L${bx} ${by}M${l(0.5)}L${bx} ${by}L${l(-0.5)}`;
}

function drop([x, y, z]: P3, r: number) {
  const [sx, sy] = iso([x, y, z]);
  return `M${sx} ${sy - r * 1.9}C${sx + r * 0.9} ${sy - r * 0.7} ${sx + r} ${sy + r * 0.2} ${sx} ${sy + r}C${sx - r} ${sy + r * 0.2} ${sx - r * 0.9} ${sy - r * 0.7} ${sx} ${sy - r * 1.9}Z`;
}

function RollX({ at, r, len, accentCore }: { at: P3; r: number; len: number; accentCore?: boolean }) {
  const c: P3 = [at[0] + len, at[1], at[2]];
  return (
    <g>
      <IsoCyl axis="x" at={at} r={r} len={len} />
      {[r * 0.72, r * 0.52].map((k) => (
        <path key={k} d={poly(ring(c, k, "yz", 40))} className="iso-thin" />
      ))}
      <path d={poly(ring(c, r * 0.3, "yz", 28))} className={accentCore ? `${AF} iso-stroke` : "iso-hole iso-stroke"} />
    </g>
  );
}

export const glyphs: Record<string, ReactNode> = {
  roll: (
    <g>
      <Sheet at={[0, 18, 0]} w={62} d={44} />
      <path d={line([0, 30, 1.6], [62, 30, 1.6])} className="iso-thin" />
      <RollX at={[0, 0, 15]} r={15} len={62} accentCore />
    </g>
  ),
  rolls: (
    <g>
      {[0, 23, 46].map((y) => (
        <IsoBox key={y} at={[0, y, 0]} size={[64, 6, 5]} />
      ))}
      <IsoBox at={[0, 0, 5]} size={[64, 52, 2.5]} />
      <RollX at={[2, 14, 19]} r={11.5} len={60} />
      <RollX at={[2, 38, 19]} r={11.5} len={60} />
      <RollX at={[2, 26, 40]} r={11.5} len={60} accentCore />
    </g>
  ),
  dial: (
    <g>
      <IsoBox at={[25, 6, 0]} size={[10, 8, 5]} />
      <IsoCyl axis="z" at={[30, 10, 5]} r={3} len={6} />
      <IsoCyl axis="y" at={[30, 2, 36]} r={26} len={8} />
      <path d={poly(ring([30, 10, 36], 22, "xz", 56))} className="iso-thin" />
      <path d={Array.from({ length: 11 }, (_, i) => line(onDial([30, 10, 36], i % 5 === 0 ? 16 : 18, 225 - i * 27, "xz"), onDial([30, 10, 36], 21, 225 - i * 27, "xz"))).join("")} className="iso-stroke" />
      <path d={line([30, 10, 36], onDial([30, 10, 36], 17, 20, "xz"))} className={A} style={{ strokeWidth: 1.6 }} />
      <path d={poly(ring([30, 10, 36], 2, "xz", 16))} className={AF} />
    </g>
  ),
  gauge: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[66, 44, 12]} />
      <path d={line([66, 0, 12], [66, -10, 12]) + line([66, 0, 0], [66, -10, 0])} className="iso-thin" />
      <path d={arrow([66, -6, 28], [66, -6, 13]) + arrow([66, -6, -16], [66, -6, -1])} className={A} />
    </g>
  ),
  width: (
    <g>
      <Sheet at={[0, 0, 0]} w={76} d={42} />
      <path d={line([0, 44, 0], [0, 56, 0]) + line([76, 44, 0], [76, 56, 0])} className="iso-thin" />
      <path d={arrow([38, 52, 0], [1, 52, 0]) + arrow([38, 52, 0], [75, 52, 0])} className={A} />
    </g>
  ),
  gloss: (
    <g>
      <Sheet at={[0, 0, 0]} w={66} d={50} h={2} />
      <path d={line([14, 6, 2.1], [24, 44, 2.1]) + line([24, 6, 2.1], [30, 28, 2.1])} className={A} style={{ strokeWidth: 1.4 }} />
    </g>
  ),
  matte: (
    <g>
      <Sheet at={[0, 0, 0]} w={66} d={50} h={2} />
      {Array.from({ length: 77 }, (_, i) => {
        const [x, y] = iso([5 + (i % 11) * 5.6, 5 + Math.floor(i / 11) * 6.4, 2.1]);
        return <circle key={i} cx={x} cy={y} r={0.55} className="fill-[var(--iso-line)]" />;
      })}
      <path d={poly([[66, 50, 2.1], [52, 50, 2.1], [66, 38, 2.1]])} className={AF} />
    </g>
  ),
  additives: (
    <g>
      <Sheet at={[0, 0, 0]} w={70} d={54} h={3} />
      {([[10, 9], [26, 16], [44, 7], [58, 14], [14, 30], [34, 32], [52, 28], [62, 40], [8, 44], [24, 46], [46, 46]] as const).map(([x, y], i) => (
        <path key={i} d={poly(ring([x, y, 3.1], 2.3, "xy", 18))} className={i === 5 ? AF : "iso-stroke"} />
      ))}
    </g>
  ),
  pellets: (
    <g>
      {([[0, 0, 0], [12, 1, 0], [24, 0, 0], [1, 12, 0], [13, 13, 0], [25, 12, 0], [0, 24, 0], [12, 25, 0], [24, 24, 0], [6, 6, 5.5], [18, 7, 5.5], [7, 18, 5.5], [19, 19, 5.5], [13, 12, 11]] as const)
        .map((p, i) => ({ p, i }))
        .sort((a, b) => a.p[2] - b.p[2] || a.p[0] + a.p[1] - (b.p[0] + b.p[1]))
        .map(({ p: [x, y, z], i }) => (
          <IsoCyl key={i} axis="z" at={[x, y, z]} r={5} len={5.5} accent={i === 13} />
        ))}
    </g>
  ),
  uv: (
    <g>
      <Sheet at={[0, 0, 0]} w={66} d={50} />
      {(() => {
        const [x, y] = iso([-6, 44, 66]);
        const rays = Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return `M${x + Math.cos(a) * 9} ${y + Math.sin(a) * 9}L${x + Math.cos(a) * 13} ${y + Math.sin(a) * 13}`;
        }).join("");
        return (
          <g>
            <circle cx={x} cy={y} r={6} className="iso-stroke" fill="none" />
            <path d={rays} className="iso-stroke" />
          </g>
        );
      })()}
      <path d={arrow([2, 40, 54], [26, 30, 3]) + arrow([8, 32, 54], [34, 22, 3]) + arrow([-4, 48, 54], [20, 38, 3])} className={A} />
    </g>
  ),
  moisture: (
    <g>
      <Sheet at={[0, 0, 0]} w={66} d={50} />
      <path d={drop([18, 14, 8], 4) + drop([44, 20, 8], 4)} className="iso-top iso-stroke" />
      <path d={drop([30, 34, 8], 5)} className={`${AF} iso-stroke`} />
    </g>
  ),
  stretch: (
    <g>
      <Sheet at={[14, 0, 0]} w={46} d={42} />
      <path d={arrow([60, 21, 0.8], [80, 21, 0.8]) + arrow([14, 21, 0.8], [-6, 21, 0.8])} className={A} />
    </g>
  ),
  document: (
    <g>
      <IsoBox at={[8, 8, 0]} size={[44, 58, 1.2]} />
      <path d={poly([[0, 0, 6], [44, 0, 6], [44, 48, 6], [34, 58, 6], [0, 58, 6]])} className="iso-top iso-stroke" />
      <path d={poly([[44, 48, 6], [34, 48, 6], [34, 58, 6]])} className={`${AF} iso-stroke`} />
      <path d={[8, 15, 22, 29, 36, 43].map((y, i) => line([7, y, 6.1], [i % 3 === 2 ? 24 : 36, y, 6.1])).join("")} className="iso-thin" />
    </g>
  ),
  checklist: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[50, 64, 2.5]} />
      <IsoBox at={[17, -3, 2.5]} size={[16, 7, 3]} />
      {[12, 28, 44].map((y) => (
        <g key={y}>
          <path d={poly(top(7, y, 2.6, 8, 8))} className="iso-stroke" fill="none" />
          <path d={line([8, y + 4.5, 2.7], [10.5, y + 7, 2.7], [14.5, y + 1.5, 2.7])} className={A} style={{ strokeWidth: 1.4 }} />
          <path d={line([20, y + 4, 2.6], [42, y + 4, 2.6])} className="iso-thin" />
        </g>
      ))}
    </g>
  ),
  seal: (
    <g>
      <Sheet at={[0, 0, 0]} w={72} d={50} h={1.2} />
      <path d={[10, 17, 24].map((y) => line([8, y, 1.3], [40, y, 1.3])).join("")} className="iso-thin" />
      <path d={poly([[50, 40, 1.3], [46, 54, 1.3], [50, 51, 1.3], [53, 55, 1.3]]) + poly([[56, 40, 1.3], [58, 55, 1.3], [61, 51, 1.3], [64, 54, 1.3]])} className="iso-top iso-stroke" />
      <path d={poly(Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * Math.PI * 2; const r = i % 2 ? 11 : 13; return [56 + Math.cos(a) * r, 34 + Math.sin(a) * r, 1.4] as P3; }))} className="iso-top iso-stroke" />
      <path d={poly(ring([56, 34, 1.5], 7, "xy", 32))} className={`${AF} iso-stroke`} />
    </g>
  ),
  plant: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[69, 44, 22]} />
      {[0, 1, 2].map((i) => {
        const x0 = i * 23;
        const x1 = x0 + 23;
        return (
          <g key={i}>
            <path d={poly([[x0, 0, 22], [x1, 0, 34], [x1, 44, 34], [x0, 44, 22]])} className="iso-top iso-stroke" />
            <path d={poly([[x1, 0, 22], [x1, 44, 22], [x1, 44, 34], [x1, 0, 34]])} className="iso-right iso-stroke" />
            <path d={line([x1, 8, 28], [x1, 36, 28])} className="iso-thin" />
          </g>
        );
      })}
      {[6, 18, 30, 42, 54].map((x) => (
        <path key={x} d={poly([[x, 44, 8], [x + 7, 44, 8], [x + 7, 44, 15], [x, 44, 15]])} className="iso-hole iso-stroke" />
      ))}
      <path d={poly([[69, 14, 0], [69, 30, 0], [69, 30, 14], [69, 14, 14]])} className="iso-hole iso-stroke" />
      <path d={[3, 6, 9, 12].map((z) => line([69, 14, z], [69, 30, z])).join("")} className="iso-thin" />
      <IsoCyl axis="z" at={[58, 8, 34]} r={3.5} len={24} />
      <path d={poly(ring([58, 8, 52], 3.6, "xy", 20))} className={A} fill="none" />
    </g>
  ),
  pin: (
    <g>
      {[0, 1, 2].map((i) => {
        const x0 = i * 22;
        const z0 = i % 2 ? 4 : 0;
        const z1 = i % 2 ? 0 : 4;
        return <path key={i} d={poly([[x0, 0, z0], [x0 + 22, 0, z1], [x0 + 22, 50, z1], [x0, 50, z0]])} className={`${i % 2 ? "iso-left" : "iso-top"} iso-stroke`} />;
      })}
      <path d={line([4, 40, 0.8], [18, 30, 3.4], [30, 34, 3.2], [44, 22, 3.2], [58, 14, 2])} className="iso-thin" style={{ strokeDasharray: "2 2" }} />
      <path d={poly(ring([33, 25, 3.6], 4, "xy", 20))} className="iso-stroke" fill="none" />
      {(() => {
        const [x, y] = iso([33, 25, 3.6]);
        return <path d={`M${x} ${y}C${x - 3} ${y - 7} ${x - 7} ${y - 11} ${x - 7} ${y - 16}A7 7 0 1 1 ${x + 7} ${y - 16}C${x + 7} ${y - 11} ${x + 3} ${y - 7} ${x} ${y}Z`} className={`${AF} iso-stroke`} />;
      })()}
      {(() => {
        const [x, y] = iso([33, 25, 3.6]);
        return <circle cx={x} cy={y - 16} r={2.6} className="iso-hole" />;
      })()}
    </g>
  ),
  cut: (
    <g>
      <Sheet at={[0, 0, 0]} w={72} d={52} />
      <path d={poly(top(16, 12, 1.6, 40, 28))} className={A} fill="none" style={{ strokeDasharray: "3 2.5" }} />
      {([[16, 12], [56, 12], [16, 40], [56, 40]] as const).map(([x, y]) => (
        <path key={`${x}${y}`} d={line([x, y, 1.6], [x, y, 24])} className="iso-thin" />
      ))}
      <IsoBox at={[16, 12, 24]} size={[40, 28, 7]} />
      <IsoCyl axis="z" at={[36, 26, 31]} r={4} len={12} />
    </g>
  ),
  tower: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[40, 40, 6]} />
      {([[2, 2], [34, 2], [2, 34], [34, 34]] as const).map(([x, y]) => (
        <IsoBox key={`${x}${y}`} at={[x, y, 6]} size={[4, 4, 84]} />
      ))}
      <path d={[30, 58].map((z) => line([4, 38, z], [36, 38, z], [36, 4, z])).join("")} className="iso-stroke" />
      <IsoCyl axis="z" at={[20, 20, 6]} r={6} len={8} />
      <path d={`${poly(ring([20, 20, 14], 6, "xy", 24))}`} className="iso-thin" />
      {(() => {
        const [bx, by] = iso([20, 20, 14]);
        const [tx, ty] = iso([20, 20, 80]);
        return <path d={`M${bx - 5} ${by}C${bx - 11} ${by - 20} ${tx - 9} ${ty + 30} ${tx - 9} ${ty}L${tx + 9} ${ty}C${tx + 9} ${ty + 30} ${bx + 11} ${by - 20} ${bx + 5} ${by}`} className="iso-top iso-stroke" />;
      })()}
      <IsoBox at={[2, 2, 90]} size={[36, 36, 3]} />
      <IsoCyl axis="x" at={[4, 16, 98]} r={4} len={32} />
      <g className="iso-solid-accent">
        <IsoCyl axis="x" at={[4, 25, 98]} r={4} len={32} accent />
      </g>
    </g>
  ),
  versus: (
    <g>
      <Sheet at={[0, 0, 0]} w={36} d={58} />
      <Sheet at={[46, 0, 0]} w={36} d={58} accent />
    </g>
  ),
  tag: (
    <g>
      <path d={poly([[12, 0, 0], [64, 0, 0], [64, 40, 0], [12, 40, 0], [0, 20, 0]])} className="iso-top iso-stroke" />
      <path d={poly(ring([12, 20, 0.1], 4, "xy", 24))} className="iso-hole iso-stroke" />
      <path d={poly(ring([12, 20, 0.1], 6.5, "xy", 24))} className={A} fill="none" />
      <path d={line([26, 12, 0.1], [54, 12, 0.1]) + line([26, 20, 0.1], [48, 20, 0.1]) + line([26, 28, 0.1], [40, 28, 0.1])} className="iso-thin" />
      {(() => {
        const [x, y] = iso([12, 20, 0.1]);
        return <path d={`M${x} ${y}C${x - 10} ${y - 18} ${x - 26} ${y - 22} ${x - 30} ${y - 8}`} className="iso-stroke" fill="none" />;
      })()}
    </g>
  ),
  box: (
    <g>
      <IsoBox at={[0, 0, 0]} size={[56, 44, 34]} />
      <path d={poly([[0, 18, 34.1], [56, 18, 34.1], [56, 26, 34.1], [0, 26, 34.1]])} className={`${AF} iso-stroke`} />
      <path d={poly([[56.1, 18, 34], [56.1, 26, 34], [56.1, 26, 24], [56.1, 18, 24]])} className={`${AF} iso-stroke`} />
      <path d={poly([[10, 44.1, 10], [30, 44.1, 10], [30, 44.1, 22], [10, 44.1, 22]])} className="iso-hole iso-stroke" />
      <path d={line([13, 44.2, 18], [26, 44.2, 18]) + line([13, 44.2, 14], [22, 44.2, 14])} className="iso-thin" />
    </g>
  ),
  layers: (
    <g>
      <Sheet at={[0, 0, 0]} w={62} d={46} h={3} />
      <path d={[[62, 46], [62, 0], [0, 46]].map(([x, y]) => line([x, y, 3], [x, y, 18]) + line([x, y, 19.5], [x, y, 34])).join("")} className="iso-thin" style={{ strokeDasharray: "1.5 2" }} />
      <Sheet at={[0, 0, 18]} w={62} d={46} accent />
      <Sheet at={[0, 0, 34]} w={62} d={46} h={3} />
    </g>
  ),
  clock: (
    <g>
      <IsoCyl axis="y" at={[30, 0, 30]} r={28} len={6} />
      <path d={poly(ring([30, 6, 30], 24, "xz", 56))} className="iso-thin" />
      <path d={Array.from({ length: 12 }, (_, i) => line(onDial([30, 6, 30], i % 3 === 0 ? 18 : 20, i * 30, "xz"), onDial([30, 6, 30], 22, i * 30, "xz"))).join("")} className="iso-stroke" />
      <path d={line([30, 6, 30], onDial([30, 6, 30], 16, 60, "xz")) + line([30, 6, 30], onDial([30, 6, 30], 11, 170, "xz"))} className={A} style={{ strokeWidth: 1.6 }} />
      <path d={poly(ring([30, 6, 30], 1.8, "xz", 14))} className={AF} />
    </g>
  ),
};
