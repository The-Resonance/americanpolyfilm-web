import { Confirm } from "@/components/wireframe/confirm";
import { HomeHeroApproved } from "@/components/blocks/home-hero-approved";

// The three proof points, word for word from John's copy doc (v1).
const proof = [
  { title: "Samples in days, not months.", body: <>In-stock film samples ship within two business days so you can stop waiting and start bringing your project to&nbsp;life.<Confirm q={1} /></> },
  { title: "Production runs that make sense.", body: <>Samples, a sample roll or a full production&nbsp;order.<Confirm q={1} /></> },
  { title: "Film in the form you need it.", body: <>Blown film up to about 100&quot; wide. Flat die film up to 30&quot;, color matched and ready to&nbsp;use.</> },
];

/**
 * Home hero after the approved design study (Concept 02), then the proof row
 * on the white page, ruled like a datasheet. The statement above the row was
 * cut on Dec 23: Lizzie found it repeated, and Paul didn't want to promise
 * any quantity. The row lines up with the logo and the menu, like the hero.
 */
export function HomeHero({ media }: { media?: React.ReactNode }) {
  return (
    <>
      <HomeHeroApproved media={media} />

      {/* The proof points from the copy doc */}
      <section aria-label="Proof points" className="bg-white text-ink">
        <div className="shell pt-10 md:pt-14">
          <div className="border-t border-ink">
            <ul className="border-b border-ink md:grid md:grid-cols-3">
              {proof.map((p) => (
                <li key={p.title} className="border-b border-border py-6 last:border-b-0 md:border-b-0 md:border-l md:px-6 md:py-8 md:first:border-l-0 md:first:pl-0">
                  <h2 className="display text-[1.375rem] leading-[1.2] tracking-[-0.015em] md:text-[1.5rem]">{p.title}</h2>
                  <p className="mt-3 max-w-[38ch] text-[0.9375rem] leading-[1.55] text-muted-foreground">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
