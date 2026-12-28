import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pages } from "@/lib/site";
import { nb } from "@/lib/nb";

const grades = [
  { name: "Aliphatic", plain: "Stays clear and never yellows.", survives: "Sunlight" },
  { name: "Polyether", plain: "Softer, stretchier, holds up to moisture.", survives: "Moisture and cold" },
  { name: "Polyester", plain: "Tough and economical.", survives: "Fuels, solvents, wear" },
];

/**
 * Home grades, after Cofactr's solutions list (A1): a navy section, the line
 * centered, then one outlined card per grade with a colored square tile and
 * its own line glyph (traced in on scroll), the name, the plain line in film
 * blue and an arrow. Rows on phones and tablets, three columns on desktop.
 */
export function GradeCards() {
  return (
    <section className="on-ink bg-ink text-white">
      <div className="shell section-y">
        <h2 className="display max-w-[20ch] text-balance text-left text-[length:var(--fs-h2)] leading-[1.06] lg:mx-auto lg:text-center">
          Three materials, <span className="text-white/45">determined by how your product needs to&nbsp;succeed.</span>
        </h2>

        <ul className="mt-12 grid max-w-[44rem] lg:mx-auto gap-4 md:mt-16 lg:max-w-none lg:grid-cols-3 lg:gap-5">
          {grades.map((g) => (
            <li key={g.name}>
              <Link
                href={pages.films.href}
                className="group relative flex h-full gap-5 border border-white/15 p-3 transition-colors hover:border-white/40 lg:flex-col lg:gap-0"
              >
                <span data-wf-graphic={`Graphic: ${g.survives.toLowerCase()}`} className="block aspect-square w-[38%] shrink-0 self-center bg-muted sm:w-36 lg:w-full" />
                <span className="flex min-w-0 flex-1 flex-col py-2 pr-2 lg:px-3 lg:pb-3 lg:pt-6">
                  <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-white/50">Survives {g.survives.toLowerCase()}</span>
                  <span className="display mt-2 text-[1.5rem] leading-[1.1] md:text-[1.75rem]">{g.name}</span>
                  <span className="mt-2 text-[0.9375rem] leading-[1.45] text-[#63C4F4]">{nb(g.plain)}</span>
                  <ArrowRight aria-hidden className="mt-auto size-6 self-end pt-0 text-[#63C4F4] transition-transform group-hover:translate-x-1 lg:mt-6" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
