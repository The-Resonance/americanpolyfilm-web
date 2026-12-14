import { box } from "./iso";
import { cn } from "@/lib/utils";

type Props = { at: readonly [number, number, number]; size: readonly [number, number, number]; accent?: boolean; className?: string };

/** A solid box: three shaded faces with a thin outline. */
export function IsoBox({ at, size, accent, className }: Props) {
  const b = box(at[0], at[1], at[2], size[0], size[1], size[2]);
  return (
    <g className={cn(accent ? "iso-solid iso-solid-accent" : "iso-solid", className)}>
      <path d={b.left} className="iso-left" />
      <path d={b.right} className="iso-right" />
      <path d={b.top} className="iso-top" />
    </g>
  );
}
