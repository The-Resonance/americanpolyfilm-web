import { IsoPanel } from "./iso-panel";
import { IsoBox } from "./iso-box";
import { iso, line } from "./iso";

const W = 170;
const D = 120;
const slabs = [
  { n: "01", z: 92, h: 14, accent: false },
  { n: "02", z: 48, h: 3, accent: true },
  { n: "03", z: 0, h: 12, accent: false },
] as const;

function weave() {
  const z = 106;
  const parts: string[] = [];
  for (let x = 10; x < W; x += 10) parts.push(line([x, 0, z], [x, D, z]));
  for (let y = 10; y < D; y += 10) parts.push(line([0, y, z], [W, y, z]));
  return parts.join("");
}

/** The laminate pulled apart: face fabric, the APi film, the backer. */
export function LaminateScene({ className }: { className?: string }) {
  const corners = [[W, D], [W, 0], [0, D]] as const;
  return (
    <IsoPanel
      id="laminate"
      title="Laminate, exploded"
      sub="Fabric, APi film, backer"
      label="Exploded drawing of a laminate: face fabric on top, the thin APi TPU film in the middle, the backer below."
      viewBox="-200 -200 480 400"
      floor={{ x: 30, y: 150 }}
      className={className}
    >
      {slabs.slice().reverse().map((s) => (
        <IsoBox key={s.n} at={[0, 0, s.z]} size={[W, D, s.h]} accent={s.accent} />
      ))}
      <path d={weave()} className="iso-thin" />
      {corners.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={line([x, y, 12], [x, y, 48])} className="iso-flow" />
          <path d={line([x, y, 51], [x, y, 92])} className="iso-flow" />
        </g>
      ))}
      {slabs.map((s) => {
        const [sx, sy] = iso([W, D / 2, s.z + s.h / 2]);
        return (
          <g key={`l${s.n}`}>
            <circle cx={sx} cy={sy} r={2} className={s.accent ? "fill-[var(--iso-accent)]" : "fill-[var(--iso-line)]"} />
            <path d={`M${sx} ${sy}H200`} className="iso-thin" />
            <text x={208} y={sy + 3.5} className={s.accent ? "iso-label iso-label-accent" : "iso-label"}>{s.n}</text>
          </g>
        );
      })}
    </IsoPanel>
  );
}
