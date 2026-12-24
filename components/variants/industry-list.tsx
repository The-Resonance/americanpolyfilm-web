import { IndustrySolutions } from "@/components/blocks/industry-solutions";
import { RotatingWord } from "@/components/blocks/rotating-word";

/** Home industries: the heading, then one panel with a tile per industry (shorter than the stacked cards, Dec 23). */
export function IndustryList() {
  return (
    <section className="bg-white py-[clamp(3.5rem,2.5rem+4vw,7rem)]">
      <div className="shell pb-10 lg:pb-14">
        <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">
          API makes film that <RotatingWord words={["heals.", "protects.", "enhances.", "beautifies."]} className="text-primary" />
        </h2>
      </div>
      <div className="shell">
        <IndustrySolutions />
      </div>
    </section>
  );
}
