import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pages, type PageKey } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SwipeRow } from "@/components/site/swipe-row";

const tones = ["bg-ice text-ink", "bg-[#cfe3f1] text-ink", "bg-brand text-white"];

/**
 * Related questions as a row of the brand grid: square edged cells with no
 * gaps, ice, a deeper ice and electric blue. Each cell is the next question a
 * buyer usually asks. On phones the three sit in a swipe row with arrows so
 * the page ends sooner; from tablet up they are three across.
 */
export function Related({ keys, title = "Related questions" }: { keys: PageKey[]; title?: string }) {
  return (
    <section aria-label={title} className="pb-8 md:pb-0">
      <SwipeRow label={title} listClassName="md:grid md:grid-cols-3 md:overflow-visible" controlsClassName="shell">
        {keys.slice(0, 3).map((k, i) => (
          <li key={k} className="w-[86%] shrink-0 snap-start md:w-auto">
            <Link
              href={pages[k].href}
              className={cn("group flex h-full min-h-[13rem] flex-col justify-between p-6 md:min-h-[20rem] md:p-8", tones[i % tones.length])}
            >
              <span className="flex items-start justify-between gap-6">
                <span className={cn("font-mono text-[0.6875rem] uppercase tracking-[0.06em]", i === 2 ? "text-white/75" : "text-ink/55")}>
                  {i === 0 ? title : pages[k].title}
                </span>
                <ArrowUpRight aria-hidden className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </span>
              <span className="mt-10 block max-w-[22ch] text-[clamp(1.25rem,1.05rem+0.7vw,1.75rem)] leading-[1.2] tracking-[-0.015em] decoration-1 underline-offset-[0.2em] group-hover:underline">
                {pages[k].question}
              </span>
            </Link>
          </li>
        ))}
      </SwipeRow>
    </section>
  );
}
