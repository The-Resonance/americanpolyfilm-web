import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { IsoGlyph } from "@/components/illustrations/iso-glyph";
import type { GlyphName } from "@/components/illustrations/iso-glyph";

type Item = { glyph: GlyphName; term: ReactNode; detail: ReactNode };

/**
 * Spec items as a hairline grid of cells, each with a small isometric drawing
 * of the idea, the term and the answer. Two across from tablet up, tight on
 * phones so a list of six doesn't run a whole screen.
 */
export function SpecGrid({ items, className }: { items: Item[]; className?: string }) {
  return (
    <dl className={cn("grid gap-px border border-border bg-border sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2", className)}>
      {items.map((it, i) => (
        <div key={i} className="flex gap-4 bg-background p-4 sm:gap-5 sm:p-6">
          <IsoGlyph name={it.glyph} className="size-16 sm:size-20" />
          <div className="min-w-0">
            <dt className="text-[1.0625rem] font-medium tracking-[-0.01em]">{it.term}</dt>
            <dd className="mt-1.5 text-[0.9375rem] leading-[1.55] text-muted-foreground">{it.detail}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

/** A slot for a real logo or certificate mark, grey in the wireframes until the client sends the file. */
export function LogoSlot({ name, className }: { name: string; className?: string }) {
  return (
    <div
      data-wf-graphic={`Logo: ${name}`}
      className={cn("grid h-20 place-items-center border border-border px-4 text-center font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground", className)}
    >
      {name}
    </div>
  );
}
