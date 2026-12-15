import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  title?: string;
  sub?: string;
  label: string;
  viewBox: string;
  children: ReactNode;
  className?: string;
};

/**
 * A light framed panel for an isometric line drawing, in the same card style
 * as the rest of the site. No mono caption: the drawing speaks for itself.
 */
export function IsoPanel({ id, label, viewBox, children, className }: Props) {
  return (
    <figure className={cn("iso iso-paper relative flex flex-col overflow-hidden border border-border", className)}>
      <svg viewBox={viewBox} id={id} role="img" aria-label={label} className="mx-auto block h-auto w-full max-w-[34rem] px-8 pb-10 pt-8 md:px-14 md:pb-14 md:pt-10" fill="none">
        {children}
      </svg>
    </figure>
  );
}
