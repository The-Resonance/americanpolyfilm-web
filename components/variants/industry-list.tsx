"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { IndustrySolutions } from "@/components/blocks/industry-solutions";

const lines: Record<(typeof industryKeys)[number], string> = {
  medical: "Drapes, covers, wound care and other products used once and thrown away.",
  industrial: "Flame retardant, UV stable and color matched film for tough jobs.",
  textiles: "Film for laminating and bonding fabric.",
  outdoor: "Seams, bonded layers and protective garments.",
  inflatables: "Film chosen for what it has to hold.",
  defense: "Made in the U.S. for programs that need domestic supply.",
};

/**
 * Home industries, after Radian (chosen over the brand grid): the six industries as a stack of large
 * titles on the left, the one you point at in full ink and the rest grey, and
 * one photo card on the right that follows along with its line underneath.
 */
export function IndustryList() {
  const [active, setActive] = useState<(typeof industryKeys)[number]>(industryKeys[0]);

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">Where our film ends up.</h2>
          {/* Phones have no hover: they get the Cofactr style picker instead, with square tiles to tap */}
          <div className="mt-10 lg:hidden">
            <IndustrySolutions />
          </div>
          <ul className="mt-12 hidden lg:block">
            {industryKeys.map((k) => (
              <li key={k}>
                <Link
                  href={pages[k].href}
                  onMouseEnter={() => setActive(k)}
                  onFocus={() => setActive(k)}
                  className={`display block py-1.5 text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-[1.1] tracking-[-0.02em] transition-colors duration-300 ${active === k ? "text-ink" : "text-ink/25 hover:text-ink/60"}`}
                >
                  {pages[k].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
          <div className="relative aspect-[4/5] overflow-hidden bg-ice">
            {industryKeys.map((k) => (
              <Image
                key={k}
                src={industryImages[k].src}
                alt={active === k ? industryImages[k].alt : ""}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className={`photo-grade object-cover transition-opacity duration-500 ${active === k ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            <div aria-hidden className="photo-tint" />
            <p className="absolute inset-x-0 bottom-0 bg-white/90 p-5 text-[0.9375rem] leading-[1.5] text-ink backdrop-blur md:m-5 md:max-w-[26rem]">
              {lines[active]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
