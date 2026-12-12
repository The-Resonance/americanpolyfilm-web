import { pages } from "@/lib/site";
import { ActionLink } from "@/components/site/action-link";
import { HeroVideo } from "@/components/blocks/hero-video";

const specs = [
  ["Thickness", "1 to 40 mil"],
  ["Hardness", "70 to 95 A"],
  ["Width", "Up to 100 in"],
  ["Production run", "From 1,500 lb"],
  ["Samples", "2 business days"],
  ["Certified to", "ISO 9001:2015"],
];

/**
 * Hero option C, after Vast: the line footage with the headline bottom left,
 * then a calm ice block that gives the one big sentence room, with the spec
 * sheet set in mono down the right edge.
 */
export function HeroStatement() {
  return (
    <section>
      <div className="on-ink relative h-[80svh] min-h-[520px] overflow-hidden bg-ink text-white">
        <HeroVideo src="/media/bubble-rise.mp4" poster="/media/bubble-rise-poster.jpg" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0)_45%,rgba(2,14,29,0.7)_100%)]" />
        <div className="shell absolute inset-x-0 bottom-0 pb-10 md:pb-14">
          <h2 className="display max-w-[12ch] text-[clamp(2.75rem,1.4rem+4vw,5.5rem)] leading-[0.98] tracking-[-0.03em]">TPU film, made to order.</h2>
          <div className="mt-8">
            <ActionLink href={pages.spec.href} tone="light">
              Request samples
            </ActionLink>
          </div>
        </div>
      </div>
      <div className="bg-ice text-ink">
        <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <p className="display text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)] leading-[1.15] tracking-[-0.02em] lg:col-span-8">
            The real question is which supplier will make your film, in your quantity, and still pick up the phone. We will.
          </p>
          <dl className="grid content-start gap-y-2 font-mono text-[0.8125rem] uppercase tracking-[0.02em] lg:col-span-3 lg:col-start-10">
            {specs.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-ink/15 pb-2">
                <dt className="text-ink/55">{k}</dt>
                <dd className="num text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
