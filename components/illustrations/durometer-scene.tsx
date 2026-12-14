import { IsoPanel } from "./iso-panel";
import { IsoBox } from "./iso-box";
import { iso, line, poly, ring } from "./iso";

const dialC = [90, 70, 124] as const;

function dialTicks() {
  const parts: string[] = [];
  for (let i = 0; i <= 10; i++) {
    const a = ((210 - i * 24) * Math.PI) / 180;
    const r0 = i % 5 === 0 ? 8 : 10;
    parts.push(line([dialC[0] + Math.cos(a) * r0, dialC[1], dialC[2] + Math.sin(a) * r0], [dialC[0] + Math.cos(a) * 12, dialC[1], dialC[2] + Math.sin(a) * 12]));
  }
  return parts.join("");
}

/** A Shore A durometer on its stand, pressing its pin into a film sample. */
export function DurometerScene({ className }: { className?: string }) {
  const a = (55 * Math.PI) / 180;
  const needle = line(dialC, [dialC[0] + Math.cos(a) * 9, dialC[1], dialC[2] + Math.sin(a) * 9]);
  const [hx, hy] = iso([90, 55, 19]);
  return (
    <IsoPanel
      id="durometer"
      title="Shore A durometer"
      sub="The flexible end of the scale"
      label="A Shore A durometer on a stand, pressing its pin into a sample of TPU film."
      viewBox="-175 -190 410 380"
      floor={{ x: 30, y: 120 }}
      className={className}
    >
      <IsoBox at={[0, 0, 0]} size={[210, 140, 16]} />
      <IsoBox at={[40, 25, 16]} size={[120, 90, 3]} accent />
      <path d={poly(ring([90, 55, 19], 10, "xy"))} className="iso-pulse fill-[color-mix(in_oklab,var(--iso-accent)_35%,transparent)] stroke-[var(--iso-accent)]" />
      <circle cx={hx} cy={hy} r={1.6} className="fill-[var(--iso-accent)]" />
      <IsoBox at={[178, 46, 16]} size={[18, 18, 149]} />
      <path d={line([90, 55, 150], [90, 55, 166])} className="iso-stroke" />
      <IsoBox at={[78, 48, 165]} size={[118, 14, 10]} />
      <g className="iso-press">
        <path d={line([90, 55, 84], [90, 55, 28])} className="iso-stroke" />
        <IsoBox at={[84, 49, 84]} size={[12, 12, 11]} />
        <IsoBox at={[70, 40, 95]} size={[40, 30, 55]} />
        <path d={poly(ring(dialC, 14, "xz"))} className="iso-stroke fill-[var(--iso-bg)]" />
        <path d={dialTicks()} className="iso-thin" />
        <path d={needle} className="stroke-[var(--iso-accent)] [stroke-width:1.5] [stroke-linecap:round]" />
      </g>
    </IsoPanel>
  );
}
