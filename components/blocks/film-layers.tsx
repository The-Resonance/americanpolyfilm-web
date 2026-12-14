import { Reveal } from "@/components/site/reveal";
import { LaminateScene } from "@/components/illustrations/laminate-scene";

const layers = [
  { n: "01", label: "Face fabric", line: "What your customer sees and touches.", strip: "h-7 bg-[#cfe3f1] md:h-9", film: false },
  { n: "02", label: "APi TPU film, 1 to 40 mil", line: "The layer that does the work: it seals, stretches and holds.", strip: "h-2 bg-brand md:h-2.5", film: true },
  { n: "03", label: "Backer", line: "Bonded on your line, by heat or adhesive.", strip: "h-5 bg-ink md:h-6", film: false },
] as const;

/**
 * The film nobody sees, drawn like a lamination spec: a thin cross section in
 * the brand colors, the APi film the thinnest strip, in electric blue, then
 * the three layers on ruled rows. Light, technical, on white. No 3D.
 */
export function FilmLayers() {
  return (
    <section aria-labelledby="layers-heading" className="section-y bg-white text-ink">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
        <Reveal className="lg:col-span-5 lg:row-start-1">
          <h2 id="layers-heading" className="display text-balance text-[length:var(--fs-h2)] leading-[1.04]">
            The layer nobody sees. <span className="text-ink/40">It does the job the fabric can&apos;t.</span>
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <LaminateScene />
        </Reveal>
        <div className="lg:col-span-5 lg:row-start-2 lg:self-end">
          <ol className="border-t border-ink">
            {layers.map((l, i) => (
              <Reveal as="li" key={l.n} delay={i * 0.05} className="grid gap-2 border-b border-border py-5 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-x-6">
                <span className={`num font-mono text-[0.6875rem] tracking-[0.06em] ${l.film ? "text-brand" : "text-muted-foreground"}`}>{l.n}</span>
                <span className={`display text-[1.25rem] leading-[1.2] ${l.film ? "text-brand" : ""}`}>{l.label}</span>
                <span className="text-[0.9375rem] leading-[1.5] text-muted-foreground md:col-start-2">{l.line}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
