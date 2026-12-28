import { IndustryAccordion } from "@/components/blocks/industry-accordion";
import { RotatingWord } from "@/components/blocks/rotating-word";

/** Home industries: the heading, then the photo and the industries that open one at a time (Dec 28). */
export function IndustryList() {
  return (
    <section className="bg-white py-[clamp(3.5rem,2.5rem+4vw,7rem)]">
      <div className="shell">
        <h2 className="display pb-10 text-[length:var(--fs-h2)] leading-[1.04] lg:pb-14">
          API makes film that <RotatingWord words={["heals.", "protects.", "enhances.", "beautifies."]} className="text-primary" />
        </h2>
        <IndustryAccordion />
      </div>
    </section>
  );
}
