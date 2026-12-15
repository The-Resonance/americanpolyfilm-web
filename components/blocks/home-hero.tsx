import { StatementScroll } from "@/components/blocks/statement-scroll";
import { Confirm } from "@/components/wireframe/confirm";
import { H11Terminal } from "@/components/hero-lab/h11-terminal";
import { StickyHold } from "@/components/blocks/sticky-hold";

// The three proof points, word for word from John's copy doc (v1).
const proof = [
  { title: "Samples in days, not months.", body: <>In stock film samples ship within two business days so you can stop waiting and start bringing your project to&nbsp;life.<Confirm q={1} /></> },
  { title: "Production runs that make sense.", body: <>Standard runs start around 1,500 to 2,000&nbsp;lb.<Confirm q={1} /></> },
  { title: "Film in the form you need it.", body: <>Blown film up to about 100&quot; wide. Flat die film up to 36&quot;, color matched and ready to&nbsp;use.</> },
];

/**
 * Home hero, option 11 from the hero lab: footage band on top, the headline
 * with the industry word rolling up, John's subhead and one ask beside it.
 * Then the blue statement card and the proof row. Nothing over an image.
 */
export function HomeHero() {
  return (
    <>
      {/* Option 11 from the hero lab, after Aeye: the footage as a band across the top, then the headline with the industry word rolling up, the pitch and the ask beside it. No text over the footage. */}
      {/* The hero holds still and the blue statement slides up over it */}
      <div className="relative">
        <StickyHold>
          <section aria-label="Introduction">
            <H11Terminal />
          </section>
        </StickyHold>
        <StatementScroll />
      </div>

      {/* Proof points from the copy doc, ruled like a datasheet on the white page */}
      <section aria-label="Proof points" className="bg-white text-ink">
        <div className="shell section-y">
          <ul className="border-y border-ink md:grid md:grid-cols-3">
            {proof.map((p) => (
              <li key={p.title} className="border-b border-border py-6 last:border-b-0 md:border-b-0 md:border-l md:px-6 md:py-8 md:first:border-l-0 md:first:pl-0">
                <h2 className="display text-[1.375rem] leading-[1.2] tracking-[-0.015em] md:text-[1.5rem]">{p.title}</h2>
                <p className="mt-3 max-w-[38ch] text-[0.9375rem] leading-[1.55] text-muted-foreground">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
