import Image from "next/image";
import Link from "next/link";
import { pages } from "@/lib/site";

const grades = [
  { name: "Aliphatic", plain: "Stays clear and never yellows", survives: "Sunlight", uses: "Outdoor use and clear applications", img: "/media/film-light.webp" },
  { name: "Polyether", plain: "Softer, stretchier, holds up to moisture", survives: "Moisture and cold", uses: "Skin contact products, textiles, products that get wet", img: "/media/film-navy.webp" },
  { name: "Polyester", plain: "Tough and economical", survives: "Fuels, solvents, wear", uses: "High volume single use medical, industrial, inflatables that hold helium", img: "/media/film-deep.webp" },
];

/**
 * Home grades, after Infinite Machine's product cards (chosen over the table): three cells split
 * by hairlines. Name top left, a short mono spec list top right, the film as
 * the picture, and the plain line with the ask along the bottom.
 */
export function GradeCards() {
  return (
    <section className="bg-white">
      <div className="shell section-y">
        <h2 className="display max-w-[18ch] text-[length:var(--fs-h2)] leading-[1.04]">
          Three grades. <span className="text-ink/40">Pick by what the product has to survive.</span>
        </h2>
      </div>
      <div className="grid border-y border-border lg:grid-cols-3">
        {grades.map((g, i) => (
          <div key={g.name} className={`flex min-w-0 flex-col ${i > 0 ? "border-t border-border lg:border-l lg:border-t-0" : ""}`}>
            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between sm:gap-6 md:p-8 lg:flex-col lg:justify-start xl:flex-row xl:justify-between">
              <h3 className="display text-[length:var(--step-4)] leading-none">{g.name}</h3>
              <dl className="min-w-0 font-mono text-[0.6875rem] uppercase leading-[1.6] tracking-[0.03em]">
                <div className="flex gap-3">
                  <dt className="text-muted-foreground">Survives</dt>
                  <dd>{g.survives}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="text-muted-foreground">Shore</dt>
                  <dd>70 to 95 A</dd>
                </div>
              </dl>
            </div>
            <div className="relative mx-6 aspect-[4/3] overflow-hidden bg-ink md:mx-8 md:aspect-[16/9] lg:aspect-[4/3]">
              <Image src={g.img} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-auto flex items-end justify-between gap-6 p-6 md:p-8">
              <div className="min-w-0">
                <p className="text-[0.9375rem]">{g.plain}</p>
                <p className="mt-1 max-w-[30ch] text-[0.8125rem] leading-[1.5] text-muted-foreground">{g.uses}</p>
              </div>
              <Link href={pages.spec.href} className="shrink-0 border border-ink px-4 py-2 text-[0.875rem] transition-colors hover:bg-ink hover:text-white">
                Request
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
