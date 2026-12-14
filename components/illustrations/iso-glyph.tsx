import { cn } from "@/lib/utils";

export type GlyphName =
  | "roll" | "rolls" | "dial" | "gauge" | "width" | "gloss" | "matte" | "additives" | "pellets" | "uv" | "moisture" | "stretch"
  | "document" | "checklist" | "seal" | "plant" | "pin" | "cut" | "tower" | "versus" | "tag" | "box" | "layers" | "clock";

/**
 * One small isometric drawing on its dark tile: hairline white strokes, glassy
 * faces, one accent detail, in the same family as the big drawings. Drawn
 * once at high resolution and served as a light image. Decorative: the text
 * beside it says the same thing.
 */
export function IsoGlyph({ name, className }: { name: GlyphName; className?: string }) {
  return (
    <span aria-hidden className={cn("relative block aspect-square shrink-0 overflow-hidden bg-[#06070a]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-keep-img src={`/illustrations/tiles/${name}.webp`} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
    </span>
  );
}
