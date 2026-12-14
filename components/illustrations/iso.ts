/**
 * Isometric projection helpers for the line drawings. X runs to the lower
 * right, Y to the lower left, Z straight up. One unit is one SVG pixel.
 */
export type P3 = readonly [number, number, number];

const C = Math.cos(Math.PI / 6);
const f = (n: number) => Number(n.toFixed(2));

export function iso([x, y, z]: P3): [number, number] {
  return [f((x - y) * C), f((x + y) * 0.5 - z)];
}

export function poly(pts: readonly P3[]) {
  return `M${pts.map((p) => iso(p).join(" ")).join("L")}Z`;
}

export function line(...pts: readonly P3[]) {
  return `M${pts.map((p) => iso(p).join(" ")).join("L")}`;
}

/** The three faces a viewer sees on a box: top, left (y = max) and right (x = max). */
export function box(x: number, y: number, z: number, w: number, d: number, h: number) {
  return {
    top: poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]),
    left: poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]),
    right: poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]),
  };
}

/** A circle drawn in one of the three planes, as 3D points. */
export function ring(c: P3, r: number, plane: "xy" | "xz" | "yz", n = 56): P3[] {
  const out: P3[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const u = Math.cos(a) * r;
    const v = Math.sin(a) * r;
    out.push(plane === "xy" ? [c[0] + u, c[1] + v, c[2]] : plane === "xz" ? [c[0] + u, c[1], c[2] + v] : [c[0], c[1] + u, c[2] + v]);
  }
  return out;
}

/** A floor grid on z = 0, fading out from the middle through a mask. */
export function grid(extent: number, step: number) {
  const parts: string[] = [];
  for (let v = -extent; v <= extent; v += step) {
    parts.push(line([v, -extent, 0], [v, extent, 0]), line([-extent, v, 0], [extent, v, 0]));
  }
  return parts.join("");
}
