import type { GlyphName } from "@/components/illustrations/iso-glyph";

/* The industries the hero cycles through: the word, a plant photo and a line glyph for each. */
export const industries: { word: string; img: string; alt: string; glyph: GlyphName }[] = [
  { word: "medical devices", img: "/media/bubble-top.webp", alt: "Looking down into the blown film bubble", glyph: "seal" },
  { word: "apparel", img: "/media/winder.webp", alt: "Film winding onto cores", glyph: "layers" },
  { word: "outdoor gear", img: "/media/roller-blue.webp", alt: "Film over a blue roller", glyph: "stretch" },
  { word: "inflatables", img: "/media/bubble-die.webp", alt: "The bubble rising off the die", glyph: "moisture" },
  { word: "industrial parts", img: "/media/roller-steel.webp", alt: "Steel roller on the take off deck", glyph: "gauge" },
  { word: "defense", img: "/media/rolls-crop.webp", alt: "Rolls of heavy gauge film", glyph: "rolls" },
];

export const words = industries.map((i) => i.word);

export const specs = [
  { k: "Thickness", v: "1 to 40 mil" },
  { k: "Width", v: "Up to 100 in" },
  { k: "Hardness", v: "Shore A" },
  { k: "Samples", v: "In 2 days" },
];

export const sub =
  "Family run in Branford, Connecticut since 1998. Extruded to order from 1 to 40 mil and up to 100 inches wide, with a sample in days before you commit.";
