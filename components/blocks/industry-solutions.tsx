"use client";

import { useState } from "react";
import Image from "next/image";
import { Factory, Mountain, Shield, Shirt, Stethoscope, Wind } from "lucide-react";
import { industryImages, industryKeys, pages } from "@/lib/site";
import { ActionLink } from "@/components/site/action-link";

type Key = (typeof industryKeys)[number];

/** Each industry's own headline, lede and use list, taken from its page. */
const data: Record<Key, { icon: typeof Factory; title: string; lede: string; uses: string[] }> = {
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
  const d = data[active];
  const i = industryKeys.indexOf(active);

  return (
    <div>
      <div role="tablist" aria-label="Industries" className="flex flex-wrap gap-2 md:gap-3">
        {industryKeys.map((k) => {
          const Icon = data[k].icon;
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
              className={`grid size-12 place-items-center transition-colors md:size-20 ${on ? "bg-brand text-white" : "text-ink/45 shadow-[inset_0_0_0_1px_var(--border)] hover:text-ink hover:shadow-[inset_0_0_0_1px_var(--ink)]"}`}
            >
              <Icon aria-hidden className="size-5 md:size-7" strokeWidth={1.25} />
            </button>
          );
        })}
      </div>

      <div id="industry-panel" role="tabpanel" className="mt-6 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-5 gap-y-8 border-t border-ink pt-6 md:mt-8 md:gap-x-8 md:pt-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="flex gap-3 lg:gap-6">
            <span className="num pt-1 font-mono text-[0.6875rem] text-muted-foreground lg:pt-2 lg:text-[0.8125rem]">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="display text-[1.25rem] leading-[1.08] md:text-[1.75rem] lg:text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)]">{pages[active].title}</h3>
          </div>
          <div className="relative mt-4 aspect-[3/4] overflow-hidden bg-ice md:aspect-[4/3] lg:mt-8">
            <Image key={active} src={industryImages[active].src} alt={industryImages[active].alt} fill sizes="(min-width: 1024px) 30vw, 40vw" className="photo-grade object-cover" />
            <div aria-hidden className="photo-tint" />
          </div>
        </div>
        <div className="lg:col-span-4">
          <p className="display text-[1.125rem] leading-[1.18] md:text-[1.5rem] lg:text-[clamp(1.5rem,1.2rem+1vw,2rem)] lg:leading-[1.15]">{d.title}</p>
          <p className="mt-3 max-w-[42ch] text-[0.875rem] leading-[1.5] text-muted-foreground md:text-base lg:mt-6 lg:leading-[1.6]">{d.lede}</p>
          <ActionLink href={pages[active].href} tone="ink" className="mt-5 lg:mt-10">
            Learn more
          </ActionLink>
        </div>
        <ul className="col-span-2 grid content-start gap-3 border-t border-border pt-6 lg:col-span-4 lg:gap-4 lg:border-t-0 lg:pt-0">
          {d.uses.map((u) => (
            <li key={u} className="flex gap-3 text-[0.875rem] leading-[1.45] lg:text-[0.9375rem]">
              <span aria-hidden className="mt-[0.4em] size-2 shrink-0 bg-brand" />
              {u}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
