import { StatementScroll } from "@/components/blocks/statement-scroll";
import { HeroCard } from "@/components/blocks/hero-card";

const specs = [
  { label: "Thickness", value: "1 to 40 mil", note: "25 µm to 1 mm" },
  { label: "Hardness", value: "70 to 95 A", note: "Shore A scale" },
  { label: "Width", value: "Up to 100 in", note: "Blown film" },
];

/**
 * Home hero after the T1 Energy reference: real footage of the line full
 * screen, the header floating over it, the headline set light at the bottom
 * left with one ask, and a small card bottom right that leads to the
 * checklist. Square corners, as in the APi brand. Under it, the electric blue
 * spec band from the Melt Strength boards.
 */
export function HomeHero() {
  return (
    <>
      <HeroCard />

      <StatementScroll />

      {/* The sentence, then the specs ruled like a datasheet on the white page */}
      <section className="bg-white text-ink">
        <div className="shell section-y">
          {/* The specs as a datasheet row: mono label, value, note, ruled like a TDS */}
          <dl className="border-y border-ink md:grid md:grid-cols-4">
            {[...specs, { label: "Production run", value: "From 1,500 lb", note: "Samples in 2 days" }].map((s) => (
              <div key={s.label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-baseline gap-4 border-b border-border py-5 last:border-b-0 md:flex md:flex-col md:gap-0 md:border-b-0 md:border-l md:px-6 md:py-8 md:first:border-l-0 md:first:pl-0">
                <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted-foreground">{s.label}</dt>
                <dd className="md:mt-10">
                  <span className="display num block text-[1.5rem] leading-none tracking-[-0.02em] md:text-[clamp(1.75rem,1.1rem+1.4vw,2.75rem)]">{s.value}</span>
                  <span className="mt-2 block text-[0.8125rem] text-brand md:mt-4">{s.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
