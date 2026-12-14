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

const AX = { x: [C, 0.5], y: [-C, 0.5], z: [0, -1] } as const;

function closed(pts: [number, number][]) {
  return `M${pts.map((p) => p.join(" ")).join("L")}Z`;
}

/** A cylinder along one axis, starting at c and running len units. */
export function cyl(axis: "x" | "y" | "z", c: P3, r: number, len: number) {
  const plane = axis === "x" ? "yz" : axis === "y" ? "xz" : "xy";
  const end: P3 = axis === "x" ? [c[0] + len, c[1], c[2]] : axis === "y" ? [c[0], c[1] + len, c[2]] : [c[0], c[1], c[2] + len];
  const a = ring(c, r, plane).map(iso);
  const b = ring(end, r, plane).map(iso);
  const d = AX[axis];
  const n = [-d[1], d[0]];
  const dot = (p: [number, number]) => p[0] * n[0] + p[1] * n[1];
  const ext = (pts: [number, number][]) => {
    let hi = pts[0];
    let lo = pts[0];
    for (const p of pts) {
      if (dot(p) > dot(hi)) hi = p;
      if (dot(p) < dot(lo)) lo = p;
    }
    return [hi, lo];
  };
  const [a1, a0] = ext(a);
  const [b1, b0] = ext(b);
  return {
    far: closed(a),
    near: closed(b),
    body: `M${a1.join(" ")}L${b1.join(" ")}L${b0.join(" ")}L${a0.join(" ")}Z`,
    sides: `M${a1.join(" ")}L${b1.join(" ")}M${a0.join(" ")}L${b0.join(" ")}`,
  };
}

/** A point on a circle in a vertical plane, angle in degrees (0 = +u, 90 = up). */
export function onDial(c: P3, r: number, deg: number, plane: "xz" | "yz"): P3 {
  const a = (deg * Math.PI) / 180;
  return plane === "xz" ? [c[0] + Math.cos(a) * r, c[1], c[2] + Math.sin(a) * r] : [c[0], c[1] - Math.cos(a) * r, c[2] + Math.sin(a) * r];
}
