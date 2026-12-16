import Link from "next/link";
import { nb } from "@/lib/nb";
import { ArrowRight } from "lucide-react";
import { pages, type PageKey } from "@/lib/site";
import { answers } from "@/lib/answers";
import { cn } from "@/lib/utils";
import { SwipeRow } from "@/components/site/swipe-row";

const tones = ["bg-ice text-ink", "bg-[#cfe3f1] text-ink", "bg-brand text-white"];

/**
 * Related pages as a row of the brand grid: square edged cells, ice, a
 * deeper ice and electric blue. Each cell is the page's name, a short answer
 * (its intro line, from lib/answers) and "Learn more", so it reads as a link
 * to a page, not an FAQ that opens in place (Alex's feedback, agreed by John). On phones they sit in a swipe row inside the page gutter,
 * with a gap between cards, the next card peeking, and the arrows below.
 * From tablet up they are three across with no gaps.
 */
export function Related({ keys, title = "Related" }: { keys: PageKey[]; title?: string }) {
  return (
    <section aria-labelledby="related-heading" className="section-y pt-0 md:pt-0">
      <div className="shell">
        <h2 id="related-heading" className="border-t border-border pt-6 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground md:pt-8">
          {title}
        </h2>
        <SwipeRow
          label={title}
          listClassName="-mx-[var(--gutter)] mt-6 scroll-px-[var(--gutter)] gap-3 px-[var(--gutter)] after:block after:w-px after:shrink-0 md:mx-0 md:mt-8 md:grid md:grid-cols-3 md:gap-0 md:overflow-visible md:px-0 md:after:hidden"
        >
          {keys.slice(0, 3).map((k, i) => (
            <li key={k} className="w-[84%] shrink-0 snap-start md:w-auto">
              <Link
                href={pages[k].href}
                className={cn("group flex h-full min-h-[15rem] flex-col justify-between p-6 md:min-h-[20rem] md:p-8", tones[i % tones.length])}
              >
                <span className="block">
                  <span className="block max-w-[20ch] text-balance text-[clamp(1.375rem,1.15rem+0.7vw,1.75rem)] leading-[1.15] tracking-[-0.015em]">
                    {nb(pages[k].title)}
                  </span>
                  {answers[k] ? (
                    <span className={cn("mt-4 block max-w-[46ch] text-pretty text-[0.9375rem] leading-[1.5]", i === 2 ? "text-white/80" : "text-ink/70")}>
                      {answers[k]}
                    </span>
                  ) : null}
                </span>
                <span className="mt-8 block">
                  <span className="flex items-center justify-between border-t border-current/20 pt-4 text-[0.9375rem]">
                    Learn more
                    <span data-keep-icon className="grid size-9 place-items-center border border-current/25 transition-colors group-hover:bg-current/10">
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
