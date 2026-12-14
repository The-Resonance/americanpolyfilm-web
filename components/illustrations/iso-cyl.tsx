import { cyl, type P3 } from "./iso";

type Props = { axis: "x" | "y" | "z"; at: P3; r: number; len: number; accent?: boolean; cap?: "top" | "bg" };

/** A solid cylinder: far cap, body, outline, near cap. */
export function IsoCyl({ axis, at, r, len, accent, cap = "top" }: Props) {
  const c = cyl(axis, at, r, len);
  return (
    <g className={accent ? "iso-solid-accent" : undefined}>
      <path d={c.far} className="iso-right iso-stroke" />
      <path d={c.body} className="iso-left" />
      <path d={c.sides} className="iso-stroke" />
      <path d={c.near} className={`${cap === "bg" ? "iso-hole" : "iso-top"} iso-stroke`} />
    </g>
  );
}
