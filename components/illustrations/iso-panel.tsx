import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { grid } from "./iso";

type Props = {
  id: string;
  title: string;
  sub?: string;
  label: string;
  viewBox: string;
  children: ReactNode;
  className?: string;
  floor?: { x: number; y: number; extent?: number };
};

/**
 * A dark framed panel for an isometric line drawing: a short mono caption in
 * the corner, a faint floor grid that fades out, and the drawing itself.
 */
export function IsoPanel({ id, title, sub, label, viewBox, children, className, floor }: Props) {
  const [vx, vy, vw, vh] = viewBox.split(" ").map(Number);
  const fx = floor?.x ?? vx + vw / 2;
  const fy = floor?.y ?? vy + vh * 0.7;
  return (
    <figure className={cn("iso relative overflow-hidden border border-ink-line", className)}>
      <figcaption className="absolute left-5 top-5 z-10 font-mono text-[0.6875rem] uppercase leading-[1.75] tracking-[0.1em] md:left-7 md:top-7">
        <span className="block text-[var(--iso-text)]">{title}</span>
        {sub ? <span className="block text-[var(--iso-muted)]">{sub}</span> : null}
      </figcaption>
      <svg viewBox={viewBox} role="img" aria-label={label} className="block h-auto w-full" fill="none">
        <defs>
          <radialGradient id={`${id}-fade`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={`${id}-mask`}>
            <ellipse cx={fx} cy={fy} rx={vw * 0.55} ry={vh * 0.42} fill={`url(#${id}-fade)`} />
          </mask>
        </defs>
        <g mask={`url(#${id}-mask)`}>
          <path d={grid(floor?.extent ?? 400, 20)} transform={`translate(${fx} ${fy})`} className="iso-grid" />
        </g>
        {children}
      </svg>
    </figure>
  );
}
