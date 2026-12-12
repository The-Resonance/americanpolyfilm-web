import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

const lines: Record<(typeof industryKeys)[number], string> = {
  medical: "Drapes, covers, wound care and other products used once and thrown away.",
  industrial: "Flame retardant, UV stable and color matched film for tough jobs.",
  textiles: "Film for laminating and bonding fabric.",
  outdoor: "Seams, bonded layers and protective garments.",
  inflatables: "Film chosen for what it has to hold.",
  defense: "Made in the U.S. for programs that need domestic supply.",
};

/**
 * Six industries, not six equal cards: medical carries most of the volume, so
 * it gets the tall tile. The rest step down in a deliberate rhythm.
 */
export function IndustryMosaic() {
  const layout = [
    "md:col-span-6 md:row-span-2 aspect-[4/5] md:aspect-auto",
    "md:col-span-6 aspect-[16/10] md:aspect-auto",
    "md:col-span-3 aspect-[4/5] md:aspect-auto",
    "md:col-span-3 aspect-[4/5] md:aspect-auto",
    "md:col-span-4 aspect-[4/3] md:aspect-auto",
    "md:col-span-8 aspect-[16/9] md:aspect-auto",
  ];
  return (
    <ul className="grid gap-3 md:auto-rows-[260px] md:grid-cols-12 lg:auto-rows-[300px]">
      {industryKeys.map((k, i) => (
        <Reveal as="li" key={k} delay={i * 0.04} className={cn("relative", layout[i])}>
          <Link href={pages[k].href} className="group cut-32 absolute inset-0 block overflow-hidden bg-ink">
            <Image
              src={industryImages[k].src}
              alt={industryImages[k].alt}
              fill
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
              className="object-cover opacity-80 transition-[transform,opacity] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-hover:opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="on-ink absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 text-ink-foreground md:p-8">
              <div>
                <h3 className={cn("display", i === 0 ? "text-[length:var(--step-5)]" : i === 2 || i === 3 ? "text-[length:var(--step-2)] leading-[1.05]" : "text-[length:var(--step-3)]")}>{pages[k].title}</h3>
                <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-snug text-ink-foreground/85">{lines[k]}</p>
              </div>
              <span className="slant-both flex size-11 shrink-0 items-center justify-center bg-ink-foreground text-ink transition-colors duration-200 group-hover:bg-brand group-hover:text-brand-foreground">
                <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
