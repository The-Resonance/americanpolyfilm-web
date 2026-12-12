import Image from "next/image";
import Link from "next/link";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { ApiLockup } from "@/components/site/logo";
import { cn } from "@/lib/utils";

const lines: Record<(typeof industryKeys)[number], string> = {
  medical: "Drapes, covers, wound care and other products used once and thrown away.",
  industrial: "Flame retardant, UV stable and color matched film for tough jobs.",
  textiles: "Film for laminating and bonding fabric.",
  outdoor: "Seams, bonded layers and protective garments.",
  inflatables: "Film chosen for what it has to hold.",
  defense: "Made in the U.S. for programs that need domestic supply.",
};

type Key = (typeof industryKeys)[number];

/**
 * The brand grid from the Melt Strength boards, used for the industries:
 * square cells with no gaps and no borders. An ice cell carries the heading,
 * the six industries are photo cells, and two brand cells (the lockup on
 * electric blue, a film macro on navy) set the rhythm on large screens.
 */
export function IndustryGrid() {
  const cell = "relative aspect-[4/3] overflow-hidden md:aspect-square";
  const order: (Key | "lockup" | "film")[] = ["medical", "industrial", "textiles", "lockup", "outdoor", "inflatables", "film", "defense"];

  return (
    <section aria-labelledby="industries-heading" className="grid md:grid-cols-2 lg:grid-cols-3">
      <div className={cn(cell, "flex flex-col justify-between bg-ice p-6 text-ink md:col-span-2 md:aspect-auto md:min-h-[22rem] lg:col-span-1 lg:aspect-square md:p-10")}>
        <h2 id="industries-heading" className="display max-w-[11ch] text-[length:var(--fs-h2)] leading-[1.04]">
          Where our film ends up.
        </h2>
        <div className="mt-8">
          <p className="max-w-[36ch] leading-[1.55] text-ink/70">Most of it goes into single use medical products. The rest ends up in jackets, inflatables and industrial parts.</p>
          <Link href={pages.industries.href} className="mt-6 inline-block text-primary underline decoration-1 underline-offset-[5px]">
            All industries
          </Link>
        </div>
      </div>

      {order.map((k) => {
        if (k === "lockup") {
          return (
            <div key={k} aria-hidden className={cn(cell, "hidden place-items-center bg-brand text-white lg:grid")}>
              <ApiLockup className="w-[56%]" />
            </div>
          );
        }
        if (k === "film") {
          return (
            <div key={k} aria-hidden className={cn(cell, "hidden bg-ink lg:block")}>
              <Image src="/media/film-deep.webp" alt="" fill sizes="33vw" className="object-cover" />
            </div>
          );
        }
        const img = industryImages[k];
        return (
          <Link key={k} href={pages[k].href} className={cn(cell, "group block bg-ink text-white")}>
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="photo-grade object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
            <div aria-hidden className="photo-tint" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,29,0)_45%,rgba(2,14,29,0.78)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <p className="display text-[length:var(--fs-h3)] leading-[1.15] decoration-1 underline-offset-[0.18em] group-hover:underline group-focus-visible:underline">{pages[k].title}</p>
              <p className="mt-2 max-w-[34ch] text-[0.9375rem] leading-[1.5] text-white/80">{lines[k]}</p>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
