import { Reveal } from "@/components/site/reveal";
import { IsoGlyph, type GlyphName } from "@/components/illustrations/iso-glyph";

const layers = [
  { n: "01", label: "Face fabric", line: "What your customer sees and touches.", glyph: "layers", film: false },
  { n: "02", label: "APi TPU film, 1 to 40 mil", line: "The layer that does the work: it seals, stretches and holds.", glyph: "roll", film: true },
  { n: "03", label: "Backer", line: "Bonded on your line, by heat or adhesive.", glyph: "seal", film: false },
] as const satisfies readonly { n: string; label: string; line: string; glyph: GlyphName; film: boolean }[];

/**
 * The film nobody sees: the three layers of a laminate side by side, each with
 * its own line drawing, the APi film in the middle outlined in electric blue.
 */
export function FilmLayers() {
  return (
    <section aria-labelledby="layers-heading" className="section-y bg-white text-ink">
      <div className="shell">
        <Reveal>
          <h2 id="layers-heading" className="display max-w-[22ch] text-balance text-[length:var(--fs-h2)] leading-[1.04]">
            The layer nobody sees <span className="text-ink/40">does the job everyone&nbsp;needs.</span>
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {layers.map((l, i) => (
            <Reveal as="li" key={l.n} delay={i * 0.06} className="flex flex-col">
              <div className={`iso grid aspect-[4/3] place-items-center bg-[var(--iso-bg)] ${l.film ? "ring-2 ring-inset ring-brand" : ""}`}>
                <IsoGlyph name={l.glyph} className="w-[62%]" />
              </div>
              <div className="grid gap-2 border-b border-border py-5">
                <span className={`num font-mono text-[0.6875rem] tracking-[0.06em] ${l.film ? "text-brand" : "text-muted-foreground"}`}>{l.n}</span>
                <span className={`display text-[1.25rem] leading-[1.2] ${l.film ? "text-brand" : ""}`}>{l.label}</span>
                <span className="text-[0.9375rem] leading-[1.5] text-muted-foreground">{l.line}</span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
