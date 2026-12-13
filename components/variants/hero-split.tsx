import { pages } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { HeroVideo } from "@/components/blocks/hero-video";

const steps = [
  { title: "Start your project", body: "What it goes into, then thickness, width and how much, if you know them. Gaps are fine." },
  { title: "Get a quote and a sample", body: "The quote states the minimum, the price and the ship date. Test the sample on your own line first." },
  { title: "We extrude it to order", body: "On our lines in Branford, with the same people on it from the quote to the last roll." },
];

/**
 * How it works, after Digital Metal (a casting manufacturer with instant
 * quotes): a split screen. White half with the heading and the three steps
 * as cells along the bottom; navy half with the film render and one floating
 * card for the sample ask. Sits right before the spec form.
 */
export function HeroSplit() {
  return (
    <section aria-labelledby="how-heading" className="grid border-t border-border lg:min-h-[44rem] lg:grid-cols-2">
      <div className="flex flex-col justify-between bg-white text-ink">
        <div className="px-[var(--gutter)] pb-14 pt-16 md:pt-24 lg:pr-12">
          <h2 id="how-heading" className="display max-w-[14ch] text-[length:var(--fs-h2)] leading-[1.04]">
            Start your project. <span className="text-ink/40">Get a quote and a sample.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ActionLink href="#spec" tone="primary">
              Start your project
            </ActionLink>
            <TextLink href={pages.firstOrder.href}>Your first order</TextLink>
          </div>
        </div>
        <ol className="grid border-t border-border sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className={`px-[var(--gutter)] py-6 sm:px-6 ${i > 0 ? "border-t border-border sm:border-l sm:border-t-0" : "sm:pl-[var(--gutter)]"}`}>
              <p className="text-[0.9375rem]">{s.title}</p>
              <p className="mt-1.5 text-[0.8125rem] leading-[1.5] text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="on-ink relative min-h-[420px] overflow-hidden bg-ink">
        <HeroVideo src="/media/hero-film.mp4" poster="/media/hero-film-poster.jpg" />
        <div className="absolute bottom-6 left-6 right-6 flex items-stretch gap-0 sm:left-auto sm:w-[22rem] md:bottom-10 md:right-10">
          <div className="flex-1 bg-white p-5 text-ink">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted-foreground">Samples</p>
            <p className="mt-2 text-[0.9375rem] leading-[1.4]">In stock film ships within two business days.</p>
          </div>
          <a href="#spec" aria-label="Request samples" className="grid w-14 place-items-center bg-brand text-white transition-colors hover:bg-ink">
            <span aria-hidden className="text-lg">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
