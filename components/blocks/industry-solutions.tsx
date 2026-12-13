"use client";

import { useState } from "react";
import Image from "next/image";
import { Factory, Mountain, Shield, Shirt, Stethoscope, Wind } from "lucide-react";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { ActionLink } from "@/components/site/action-link";

export type Key = (typeof industryKeys)[number];

/** Each industry's own headline, lede and use list, taken from its page. */
export const industryData: Record<Key, { icon: typeof Factory; title: string; lede: string; uses: string[] }> = {
  medical: {
    icon: Stethoscope,
    title: "Medical TPU film, made in the U.S. to your spec.",
    lede: "Most of what we make goes into products that are used once and thrown away. You can't reuse a bandage.",
    uses: [
      "Surgical drapes and sterile equipment covers, including covers for robotic surgical systems",
      "Advanced wound care, including dressings that use gentle suction",
      "External catheters",
      "Products that sit against skin",
      "Vacuum formed medical packaging, made on our flat die line without processing aids",
    ],
  },
  industrial: {
    icon: Factory,
    title: "Tough TPU film, with the additives built in.",
    lede: "Flame retardant, UV protection, antimicrobial and custom color are mixed into the film as it's made. Nothing is coated on afterward.",
    uses: ["Flame retardant", "UV protection", "Antimicrobial", "Color and color matching", "Permanent static dissipative film, formulated into the compound."],
  },
  textiles: {
    icon: Shirt,
    title: "TPU film for laminating and bonding fabric.",
    lede: "Film made to the thickness, width and hardness your line runs, from a U.S. supplier that ships samples in days, not weeks.",
    uses: [
      "How the film bonds to the fabric: heat, adhesive or another method",
      "Whether the finished product gets washed, flexed or stays wet",
      "The width you run and the thickness you need",
      "Color, or a color you need matched",
    ],
  },
  outdoor: {
    icon: Mountain,
    title: "TPU film for gear that gets worn hard.",
    lede: "Film that stretches, seals and holds up, from people who will work through the details with your product team.",
    uses: ["Seams in jackets and outerwear", "Bonded garments, intimates and shapewear", "Protective layers in outdoor and athletic gear"],
  },
  inflatables: {
    icon: Wind,
    title: "TPU film for inflatables. Start with what's inside.",
    lede: "The right film depends on what it's holding and for how long. Helium and air don't behave the same way, so the film shouldn't be the same either.",
    uses: [
      "Helium: polyester TPU usually holds it better.",
      "Air: polyether TPU is often the better fit, especially where flexibility matters.",
      "Wider film, fewer places to leak.",
      "For more than a decade, university labs have used our film to build soft robots.",
    ],
  },
  defense: {
    icon: Shield,
    title: "TPU film for defense programs, made in the U.S.",
    lede: "Every roll is extruded in our facility in Branford, Connecticut.",
    uses: ["Flame retardant film for protective gear and shelters", "Inflatables and bladders", "Protective garments and bonded textiles"],
  },
};

/**
 * The industries as solutions, after Cofactr's Solutions page: a row of square
 * icon tiles picks the industry; under one hairline sit its number and name
 * with a plant photo, its headline and lede with the ask, and what it is used
 * for. One line only, no grid of rules.
 */
export function IndustrySolutions() {
  const [active, setActive] = useState<Key>(industryKeys[0]);
  const d = industryData[active];
  const i = industryKeys.indexOf(active);

  return (
    <div>
      <div role="tablist" aria-label="Industries" className="grid grid-cols-6">
        {industryKeys.map((k, n) => {
          const Icon = industryData[k].icon;
          const on = k === active;
          return (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="industry-panel"
              aria-label={pages[k].title}
              onClick={() => setActive(k)}
              className={`flex aspect-square flex-col items-center justify-center gap-3 transition-colors md:aspect-auto md:h-24 ${on ? "bg-brand text-white" : n % 2 ? "bg-white text-ink/50 shadow-[inset_0_0_0_1px_var(--border)] hover:text-ink" : "bg-white text-ink/50 shadow-[inset_0_0_0_1px_var(--border)] hover:text-ink"}`}
            >
              <Icon aria-hidden className="size-5 md:size-6" strokeWidth={1.25} />
              <span className="hidden font-mono text-[0.6875rem] uppercase tracking-[0.06em] md:block">{pages[k].title}</span>
            </button>
          );
        })}
      </div>

      <div id="industry-panel" role="tabpanel" className="grid grid-cols-2 lg:grid-cols-12">
        <div className="relative aspect-square overflow-hidden bg-ink lg:col-span-5 lg:aspect-auto lg:min-h-[32rem]">
          <Image key={active} src={industryImages[active].src} alt={industryImages[active].alt} fill sizes="(min-width: 1024px) 42vw, 50vw" className="photo-grade object-cover" />
          <div aria-hidden className="photo-tint" />
        </div>
        <div className="flex flex-col justify-between gap-6 bg-ice p-4 text-ink md:p-8 lg:col-span-4 lg:p-10">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-brand">
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <span className="hidden md:inline">&nbsp;&nbsp;{pages[active].title}</span>
          </p>
          <div>
            <h3 className="display text-pretty text-[1.125rem] leading-[1.15] md:text-[1.75rem] lg:text-[clamp(1.75rem,1.3rem+1vw,2.25rem)] lg:leading-[1.08]">{d.title}</h3>
            <p className="mt-5 hidden max-w-[40ch] leading-[1.6] text-ink/70 lg:block">{d.lede}</p>
            <ActionLink href={pages[active].href} tone="ink" size="md" className="mt-8 hidden lg:inline-flex">
              Learn more
            </ActionLink>
          </div>
        </div>
        <div className="col-span-2 pt-6 lg:col-span-3 lg:pl-10 lg:pt-10">
          <p className="max-w-[44ch] text-[0.9375rem] leading-[1.55] text-muted-foreground lg:hidden">{d.lede}</p>
          <ul className="mt-6 border-t border-ink lg:mt-0">
            {d.uses.map((u) => (
              <li key={u} className="flex gap-3 border-b border-border py-3.5 text-[0.9375rem] leading-[1.45]">
                <span aria-hidden className="mt-[0.45em] size-1.5 shrink-0 bg-brand" />
                {u}
              </li>
            ))}
          </ul>
          <ActionLink href={pages[active].href} tone="ink" size="md" className="mt-8 lg:hidden">
            Learn more
          </ActionLink>
        </div>
      </div>
    </div>
  );
}
