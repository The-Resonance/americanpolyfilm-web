import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pages, type PageKey } from "@/lib/site";
import { Section } from "./section";

/** Related questions: the next thing a buyer usually asks, as full row links. */
export function Related({ keys, title = "Related questions" }: { keys: PageKey[]; title?: string }) {
  return (
    <Section tone="card" tight>
      <div className="grid gap-10 lg:grid-cols-12">
        <h2 className="label text-muted-foreground lg:col-span-3">{title}</h2>
        <ul className="lg:col-span-9">
          {keys.map((k) => (
            <li key={k} className="border-t border-border last:border-b">
              <Link href={pages[k].href} className="group grid items-center gap-2 py-6 md:grid-cols-[1fr_auto] md:gap-8">
                <span>
                  <span className="block text-[length:var(--step-1)] font-semibold tracking-[-0.01em] transition-colors group-hover:text-primary">
                    {pages[k].question}
                  </span>
                  <span className="mt-1 block text-muted-foreground">{pages[k].title}</span>
                </span>
                <ArrowRight aria-hidden className="hidden size-5 transition-transform duration-200 group-hover:translate-x-1 md:block" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
