import { Reveal } from "@/components/site/reveal";
import { SwipeRow } from "@/components/site/swipe-row";

const layers = [
  { n: "01", label: "Face fabric", line: "What your customer sees and touches.", art: "face-fabric", alt: "A laminate swatch pulled apart, the woven face fabric in focus", film: false },
  { n: "02", label: "APi TPU film, 1 to 40 mil", line: "The layer that does the work: it seals, stretches and holds.", art: "film", alt: "A laminate swatch pulled apart, the blue TPU film in focus", film: true },
  { n: "03", label: "Backer", line: "Bonded on your line, by heat or adhesive.", art: "backer", alt: "The bonded laminate, the blue film line along its edge", film: false },
];

/**
 * The film nobody sees: the three layers of a laminate side by side, each with
 * an animated illustration that acts out its line.
 * On phones the three cards become a swipe carousel.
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
        <div className="mt-12 md:mt-16">
          <SwipeRow label="The three layers" listClassName="-mx-[var(--gutter)] scroll-px-[var(--gutter)] gap-4 px-[var(--gutter)] pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {layers.map((l, i) => (
            <Reveal as="li" key={l.n} delay={i * 0.06} className="flex w-[82%] shrink-0 snap-start flex-col md:w-auto">
              <span data-wf-graphic={`Illustration: ${l.label.split(",")[0].toLowerCase()}`} className="block aspect-[4/3] w-full bg-muted" />
              <div className="grid flex-1 content-start gap-2 border-b border-border py-5">
                <span className={`num font-mono text-[0.6875rem] tracking-[0.06em] ${l.film ? "text-brand" : "text-muted-foreground"}`}>{l.n}</span>
                <span className={`display text-[1.25rem] leading-[1.2] ${l.film ? "text-brand" : ""}`}>{l.label}</span>
                <span className="text-[0.9375rem] leading-[1.5] text-muted-foreground">{l.line}</span>
              </div>
            </Reveal>
          ))}
          </SwipeRow>
        </div>
      </div>
    </section>
  );
}
