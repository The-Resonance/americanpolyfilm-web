import { Reveal } from "@/components/site/reveal";
import { BackerScene, FaceFabricScene, FilmScene } from "@/components/illustrations/layer-scenes";

const layers = [
  { n: "01", label: "Face fabric", line: "What your customer sees and touches.", Scene: FaceFabricScene, film: false },
  { n: "02", label: "APi TPU film, 1 to 40 mil", line: "The layer that does the work: it seals, stretches and holds.", Scene: FilmScene, film: true },
  { n: "03", label: "Backer", line: "Bonded on your line, by heat or adhesive.", Scene: BackerScene, film: false },
];

/**
 * The film nobody sees: the three layers of a laminate side by side, each with
 * an animated drawing that acts out its line, the APi film outlined in blue.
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
        <ol className="-mx-[var(--gutter)] mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 [scrollbar-width:none] md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
          {layers.map((l, i) => (
            <Reveal as="li" key={l.n} delay={i * 0.06} className="flex w-[82%] shrink-0 snap-start flex-col md:w-auto">
              <div className={`iso grid aspect-[4/3] place-items-center bg-[var(--iso-bg)] ${l.film ? "ring-2 ring-inset ring-brand" : ""}`}>
                <span className="block w-[86%]"><l.Scene /></span>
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
