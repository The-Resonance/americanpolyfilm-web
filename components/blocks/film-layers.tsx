import { Reveal } from "@/components/site/reveal";

const layers = [
  { n: "01", label: "Face fabric", line: "What your customer sees and touches.", tone: "bg-[#cfe3f1] text-ink", h: "md:min-h-28" },
  { n: "02", label: "APi TPU film, 1 to 40 mil", line: "The layer that does the work: it seals, stretches and holds.", tone: "bg-brand text-white", h: "md:min-h-40" },
  { n: "03", label: "Backer", line: "Bonded on your line, by heat or adhesive.", tone: "bg-ink text-white", h: "md:min-h-28" },
] as const;

/**
 * The film nobody sees, as a flat cross section in the brand's own colors:
 * three gapless bands, face fabric on top, the APi film in electric blue in
 * the middle, the backer in navy below. No 3D, no perspective.
 */
export function FilmLayers() {
  return (
    <section aria-labelledby="layers-heading" className="bg-white py-24 text-ink md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
        <Reveal className="lg:col-span-4">
          <h2 id="layers-heading" className="display text-balance text-[length:var(--fs-h2)] leading-[1.04]">
            The layer nobody sees. <span className="text-ink/40">It does the job the fabric can&apos;t.</span>
          </h2>
        </Reveal>
        <ol className="lg:col-span-8">
          {layers.map((l, i) => (
            <Reveal as="li" key={l.n} delay={i * 0.06} className={`grid gap-3 p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-center md:gap-8 md:px-8 ${l.tone} ${l.h}`}>
              <p className="flex items-baseline gap-4">
                <span className="num font-mono text-[0.6875rem] uppercase tracking-[0.06em] opacity-60">{l.n}</span>
                <span className="display text-[1.25rem] leading-[1.15] md:text-[1.5rem]">{l.label}</span>
              </p>
              <p className="max-w-[36ch] text-[0.9375rem] leading-[1.5] opacity-80">{l.line}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
