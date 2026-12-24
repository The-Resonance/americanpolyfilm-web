import { Confirm } from "@/components/wireframe/confirm";
import { H12Split } from "@/components/hero-lab/h12-split";

// The three proof points, word for word from John's copy doc (v1).
const proof = [
  { title: "Samples in days, not months.", body: <>In-stock film samples ship within two business days so you can stop waiting and start bringing your project to&nbsp;life.<Confirm q={1} /></> },
  { title: "Production runs that make sense.", body: <>Standard runs start around 1,500 to 2,000&nbsp;lb.<Confirm q={1} /></> },
  { title: "Film in the form you need it.", body: <>Blown film up to about 100&quot; wide. Flat die film up to 30&quot;, color matched and ready to&nbsp;use.</> },
];

/**
 * Home hero after Pete's concept (H12 from the hero lab), then the statement
 * and the proof row on the white page, ruled like a datasheet (option 3 of
 * the below hero proposals, picked by Israel on Dec 16). The statement and
 * the row line up with the logo and the menu, like the hero panel.
 */
export function HomeHero() {
  return (
    <>
      <section aria-label="Introduction">
        <H12Split />
      </section>

      {/* The statement, then the proof points from the copy doc */}
      <section aria-label="Proof points" className="bg-white text-ink">
        <div className="shell section-y !pb-0">
          <div className="border-t border-ink pt-10 md:pt-16">
            <p className="display max-w-[30ch] text-balance text-[clamp(1.75rem,1rem+2.4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
              You&apos;ve got a product, a spec (or half of one) and a short list of suppliers.{" "}
              <span className="text-muted-foreground">Which one will make your film, in your quantity, and still pick up the&nbsp;phone?</span>
            </p>
            <ul className="mt-10 border-y border-ink md:mt-16 md:grid md:grid-cols-3">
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
