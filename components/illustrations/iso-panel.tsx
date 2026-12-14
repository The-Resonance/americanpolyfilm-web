import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  title: string;
  sub?: string;
  label: string;
  viewBox: string;
  children: ReactNode;
  className?: string;
};

/**
 * A dark framed panel for an isometric line drawing: a short mono caption in
 * the corner and the drawing itself.
 */
export function IsoPanel({ id, title, sub, label, viewBox, children, className }: Props) {
  return (
    <figure className={cn("iso relative overflow-hidden border border-ink-line", className)}>
      <figcaption className="absolute left-5 top-5 z-10 font-mono text-[0.6875rem] uppercase leading-[1.75] tracking-[0.1em] md:left-7 md:top-7">
        <span className="block text-[var(--iso-text)]">{title}</span>
        {sub ? <span className="block text-[var(--iso-muted)]">{sub}</span> : null}
      </figcaption>
      <svg viewBox={viewBox} id={id} role="img" aria-label={label} className="block h-auto w-full" fill="none">
        {children}
      </svg>
    </figure>
  );
}
