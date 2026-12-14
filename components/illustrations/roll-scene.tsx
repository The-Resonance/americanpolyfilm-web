import { IsoPanel } from "./iso-panel";
import { IsoBox } from "./iso-box";
import { iso, line, poly, ring } from "./iso";

const W = 230;
const R = 55;
const Z = R + 2;
const SHEET = 180;

/** A wound roll of film sitting on its own unrolled sheet, with its two sizes. */
export function RollScene({ className }: { className?: string }) {
  const far = ring([0, 0, Z], R, "yz").map(iso);
  const near = ring([W, 0, Z], R, "yz").map(iso);
  const n = [-0.5, Math.cos(Math.PI / 6)];
  const dot = (p: [number, number]) => p[0] * n[0] + p[1] * n[1];
  const pick = (pts: [number, number][], max: boolean) => pts.reduce((b, p) => ((max ? dot(p) > dot(b) : dot(p) < dot(b)) ? p : b));
  const [f1, f0, n1, n0] = [pick(far, true), pick(far, false), pick(near, true), pick(near, false)];
  const body = `M${f1.join(" ")}L${n1.join(" ")}L${n0.join(" ")}L${f0.join(" ")}Z`;
  const DY = SHEET + 26;
  const [wx0, wy0] = iso([0, DY, 0]);
  const [wx1, wy1] = iso([W, DY, 0]);
  const [mx, my] = iso([W / 2, DY, 0]);
  const [tx, ty] = iso([W, SHEET * 0.62, 1]);
  return (
    <IsoPanel
      id="roll"
      title="Roll of TPU film"
      sub="Width and gauge"
      label="A roll of TPU film on its unrolled sheet, marked with its width, up to 100 inches, and its thickness, 1 to 40 mil."
      viewBox="-205 -205 500 445"
      floor={{ x: 40, y: 120 }}
      className={className}
    >
      <IsoBox at={[0, 0, 0]} size={[W, SHEET, 2]} accent />
      {[0.25, 0.5, 0.75].map((k) => (
        <path key={k} d={line([W * k, 62, 2.2], [W * k, SHEET - 4, 2.2])} className="iso-flow" />
      ))}
      <path d={poly(ring([0, 0, Z], R, "yz"))} className="iso-stroke fill-[var(--iso-right)]" />
      <path d={body} className="fill-[var(--iso-left)]" />
      <path d={`M${f1.join(" ")}L${n1.join(" ")}M${f0.join(" ")}L${n0.join(" ")}`} className="iso-stroke" />
      <path d={poly(ring([W, 0, Z], R, "yz"))} className="iso-stroke fill-[var(--iso-top)]" />
      {[22, 29, 36, 43, 50].map((r) => (
        <path key={r} d={poly(ring([W, 0, Z], r, "yz"))} className="iso-thin" />
      ))}
      <path d={poly(ring([W, 0, Z], 15, "yz"))} className="iso-stroke fill-[var(--iso-bg)]" />
      <path d={line([0, SHEET + 8, 0], [0, DY + 8, 0])} className="iso-thin" />
      <path d={line([W, SHEET + 8, 0], [W, DY + 8, 0])} className="iso-thin" />
      <path d={`M${wx0} ${wy0}L${wx1} ${wy1}`} className="iso-stroke" />
      <text x={mx - 16} y={my + 20} textAnchor="end" className="iso-label">UP TO 100 IN</text>
      <circle cx={tx} cy={ty} r={2} className="fill-[var(--iso-accent)]" />
      <path d={`M${tx} ${ty}H${tx + 34}`} className="iso-thin" />
      <text x={tx + 42} y={ty + 3.5} className="iso-label iso-label-accent">1 TO 40 MIL</text>
    </IsoPanel>
  );
}
