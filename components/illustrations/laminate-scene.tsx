import { IsoPanel } from "./iso-panel";
import { IsoBox } from "./iso-box";
import { iso, line, poly, type P3 } from "./iso";

const W = 170;
const D = 120;
/* Exploded heights; the animation presses them down onto the backer. */
const Z = { backer: 0, film: 62, fabric: 124 } as const;
const H = { backer: 10, film: 1.6, fabric: 9 } as const;

/** Basket weave: each cell shows threads running one way or the other. */
function weave(z: number) {
  const s = 10;
  const parts: string[] = [];
  for (let i = 0; i < W / s; i++) {
    for (let j = 0; j < D / s; j++) {
      const x = i * s;
      const y = j * s;
      if ((i + j) % 2 === 0) for (const k of [2.5, 5, 7.5]) parts.push(line([x + 0.8, y + k, z], [x + s - 0.8, y + k, z]));
      else for (const k of [2.5, 5, 7.5]) parts.push(line([x + k, y + 0.8, z], [x + k, y + s - 0.8, z]));
    }
  }
  return parts.join("");
}

/** Loose threads off the two front edges of the woven face. */
function fray(z: number) {
  const parts: string[] = [];
  for (let x = 6; x < W; x += 9) {
    const l = 4 + ((x * 7) % 5);
    parts.push(line([x, D, z], [x + ((x % 3) - 1), D + l, z - 1]));
  }
  for (let y = 5; y < D; y += 9) {
    const l = 4 + ((y * 5) % 5);
    parts.push(line([W, y, z], [W + l, y + ((y % 3) - 1), z - 1]));
  }
  return parts.join("");
}

/** Knit backer: rows of V stitches. */
function knit(z: number) {
  const parts: string[] = [];
  for (let y = 4; y < D - 4; y += 7) {
    for (let x = 0; x < W - 6; x += 6) parts.push(line([x + 0.5, y, z], [x + 3, y + 5, z], [x + 5.5, y, z]));
  }
  return parts.join("");
}

/** Ticks on the side faces, so each layer reads as cloth, not a slab. */
function sides(z: number, h: number, step: number) {
  const parts: string[] = [];
  for (let x = step; x < W; x += step) parts.push(line([x, D, z + 1.5], [x, D, z + h - 1.5]));
  for (let y = step; y < D; y += step) parts.push(line([W, y, z + 1.5], [W, y, z + h - 1.5]));
  return parts.join("");
}

function Leader({ z, n, accent }: { z: number; n: string; accent?: boolean }) {
  const [x, y] = iso([W, D * 0.5, z]);
  return (
    <g className="lam-tags">
      <circle cx={x} cy={y} r={2} className={accent ? "fill-[var(--iso-accent)]" : "fill-[var(--iso-line)]"} />
      <path d={`M${x} ${y}H200`} className="iso-thin" />
      <text x={206} y={y + 3.5} className={accent ? "iso-label iso-label-accent" : "iso-label"}>{n}</text>
    </g>
  );
}

/**
 * The laminate, drawn from the real materials: a woven face with frayed
 * edges, the APi film with a sheen, a knit backer. The layers press together
 * and come apart again.
 */
export function LaminateScene({ className }: { className?: string }) {
  const filmTop: P3[] = [[0, 0, Z.film + H.film], [W, 0, Z.film + H.film], [W, D, Z.film + H.film], [0, D, Z.film + H.film]];
  const guides = ([[W, D], [W, 0], [0, D]] as const).map(([x, y]) => line([x, y, H.backer], [x, y, Z.film]) + line([x, y, Z.film + H.film], [x, y, Z.fabric]));
  return (
    <IsoPanel
      id="laminate"
      title="Laminate, exploded"
      sub="Fabric, APi film, backer"
      label="Drawing of a laminate: woven face fabric, the thin APi TPU film and a knit backer press together, then pull apart."
      viewBox="-119 -147 353 306"
      className={className}
    >
      <defs>
        <clipPath id="lam-film-clip">
          <path d={poly(filmTop)} />
        </clipPath>
        <linearGradient id="lam-sheen" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g>
        <IsoBox at={[0, 0, Z.backer]} size={[W, D, H.backer]} />
        <path d={knit(Z.backer + H.backer)} className="iso-thin" />
        <path d={sides(Z.backer, H.backer, 5)} className="iso-thin" />
        <Leader z={Z.backer + H.backer / 2} n="03" />
      </g>
      <path d={guides.join("")} className="iso-flow lam-tags" />
      <g className="lam-film">
        <IsoBox at={[0, 0, Z.film]} size={[W, D, H.film]} accent />
        <g clipPath="url(#lam-film-clip)">
          <rect x={-200} y={-60} width={70} height={260} fill="url(#lam-sheen)" className="lam-sheen" transform="skewX(-30)" />
        </g>
        <Leader z={Z.film + H.film / 2} n="02" accent />
      </g>
      <g className="lam-fabric">
        <IsoBox at={[0, 0, Z.fabric]} size={[W, D, H.fabric]} />
        <path d={weave(Z.fabric + H.fabric)} className="iso-thin" />
        <path d={sides(Z.fabric, H.fabric, 4)} className="iso-thin" />
        <path d={fray(Z.fabric + H.fabric - 1)} className="iso-thin" />
        <Leader z={Z.fabric + H.fabric / 2} n="01" />
      </g>
    </IsoPanel>
  );
}
