import { cn } from "@/lib/utils";
import { glyphs, type GlyphName } from "./glyphs";

/* Fitted, square view boxes for each drawing, measured from the drawings themselves. */
const boxes: Record<string, string> = {
  roll: "-67.1 -62.1 146.4 146.4",
  rolls: "-52.1 -64.6 121.6 121.6",
  dial: "-22.3 -56.4 87.9 87.9",
  gauge: "-48.2 -36.5 117.1 117.1",
  width: "-64.6 -41.7 147.5 147.5",
  gloss: "-56.1 -36.6 126.1 126.1",
  matte: "-56.1 -36.6 126.1 126.1",
  additives: "-64.9 -41.4 141.9 141.9",
  pellets: "-31.5 -21.5 70 70",
  uv: "-58.7 -60.1 131.3 131.3",
  moisture: "-56.1 -43.6 126.1 126.1",
  stretch: "-41.7 -25.4 105.8 105.8",
  document: "-63.5 -32.7 114.8 114.8",
  checklist: "-65.7 -33.9 119.3 119.3",
  seal: "-47.8 -20.3 95.5 95.5",
  plant: "-52.9 -46.9 128.3 128.3",
  pin: "-58.1 -44.4 128.3 128.3",
  cut: "-58.9 -41.5 135.1 135.1",
  tower: "-84.8 -110 169.6 169.6",
  versus: "-66.4 -45.2 155.4 155.4",
  tag: "-37.7 -23.2 101.3 101.3",
  box: "-51.1 -48.3 112.6 112.6",
  layers: "-51.6 -51 117.1 117.1",
};

/** One small isometric drawing on its dark tile. Decorative: the text beside it says the same thing. */
export function IsoGlyph({ name, className }: { name: GlyphName; className?: string }) {
  return (
    <span aria-hidden className={cn("iso relative block aspect-square shrink-0", className)}>
      <svg viewBox={boxes[name]} className="iso-glyph absolute inset-0 m-auto block size-[76%]" fill="none">
        {glyphs[name]}
      </svg>
    </span>
  );
}
