import { cn } from "@/lib/utils";
import { glyphs } from "./glyphs";

export type GlyphName = "roll" | "rolls" | "dial" | "gauge" | "width" | "gloss" | "matte" | "additives" | "pellets" | "uv" | "moisture" | "stretch" | "document" | "checklist" | "seal" | "plant" | "pin" | "cut" | "tower" | "versus" | "tag" | "box" | "layers" | "clock";

/* Fitted, square view boxes for each drawing, measured from the drawings themselves. */
const boxes: Record<GlyphName, string> = {
  roll: "-66.9 -58.3 146.9 146.9",
  rolls: "-56.1 -51.7 122.6 122.6",
  dial: "-24.1 -57.2 89.8 89.8",
  gauge: "-49.5 -41.9 126.8 126.8",
  width: "-61.1 -37.5 139.5 139.5",
  gloss: "-54.4 -33.3 122.6 122.6",
  matte: "-54.4 -33.3 122.6 122.6",
  additives: "-58.6 -36 131 131",
  pellets: "-32.8 -23.6 65.7 65.7",
  uv: "-71.5 -73 144 144",
  moisture: "-54.4 -33 122.6 122.6",
  stretch: "-32.6 -18.2 93 93",
  document: "-59.9 -27.4 107.8 107.8",
  checklist: "-66.3 -33 120.5 120.5",
  seal: "-54.9 -34.5 128.9 128.9",
  plant: "-48.9 -45.2 119.4 119.4",
  pin: "-54.4 -34.3 122.6 122.6",
  cut: "-56.8 -43 131 131",
  tower: "-80.8 -107 161.6 161.6",
  versus: "-63.6 -39.7 147.9 147.9",
  tag: "-47.1 -30.6 112.7 112.7",
  box: "-47.6 -44.8 105.7 105.7",
  layers: "-50.1 -48.6 114.1 114.1",
  clock: "-16.6 -53.5 80 80",
};

/**
 * One small isometric line drawing on its dark tile, in the same family as
 * the big animated panels: flat faces, hairlines, one blue accent.
 * Decorative: the text beside it says the same thing.
 */
export function IsoGlyph({ name, className }: { name: GlyphName; className?: string }) {
  return (
    <span aria-hidden className={cn("iso relative block aspect-square shrink-0", className)}>
      <svg viewBox={boxes[name]} className="iso-glyph absolute inset-0 m-auto block size-[78%]" fill="none">
        {glyphs[name]}
      </svg>
    </span>
  );
}
