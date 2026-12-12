"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { BrandBars } from "@/components/elements/brand-bars";

const lines: Record<(typeof industryKeys)[number], string> = {
  medical: "Drapes, covers, wound care and other products used once and thrown away.",
  industrial: "Flame retardant, UV stable and color matched film for tough jobs.",
  textiles: "Film for laminating and bonding fabric.",
  outdoor: "Seams, bonded layers and protective garments.",
  inflatables: "Film chosen for what it has to hold.",
  defense: "Made in the U.S. for programs that need domestic supply.",
};

/**
 * The industries as an index, the way studio sites list work: numbered rows
 * on a hairline table, and one preview cell that follows the row you point
 * at or tab to. The plant photo reads as "our line", never as a stand in for
 * the industry itself. On small screens the rows stand alone.
 */
export function IndustryIndex() {
  const [active, setActive] = useState<(typeof industryKeys)[number]>(industryKeys[0]);

  return (
    <div className="grid border border-border lg:grid-cols-12">
      <div className="relative hidden border-r border-border lg:col-span-5 lg:block">
        <div className="absolute inset-0 overflow-hidden bg-ink">
          {industryKeys.map((k) => (
            <Image
              key={k}
              src={industryImages[k].src}
              alt=""
              aria-hidden
              fill
              sizes="40vw"
              className={`photo-grade object-cover transition-opacity duration-500 ${active === k ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <div aria-hidden className="photo-tint" />
          <div aria-hidden className="photo-lift" />
          <p className="label absolute bottom-5 left-5 flex items-center gap-2.5 text-white/85">
            <BrandBars className="text-film" />
            {pages[active].title}
          </p>
        </div>
      </div>

      <ol className="lg:col-span-7">
        {industryKeys.map((k, i) => (
          <li key={k} className="border-b border-border last:border-b-0">
            <Link
              href={pages[k].href}
              onMouseEnter={() => setActive(k)}
              onFocus={() => setActive(k)}
              className="group grid grid-cols-[2.5rem_1fr] gap-x-4 px-5 py-7 transition-colors hover:bg-card focus-visible:bg-card focus-visible:outline-none md:grid-cols-[3.5rem_1fr] md:px-8 md:py-9"
            >
              <span className="num pt-2 font-mono text-[0.75rem] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="display block text-[length:var(--step-4)] leading-[1.05] decoration-1 underline-offset-[0.14em] group-hover:underline group-focus-visible:underline">
                  {pages[k].title}
                </span>
                <span className="mt-3 block max-w-[46ch] text-pretty leading-[1.55] text-muted-foreground">{lines[k]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
