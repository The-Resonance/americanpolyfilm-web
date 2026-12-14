import { IndustryStack } from "@/components/blocks/industry-stack";
import { RotatingWord } from "@/components/blocks/rotating-word";

/** Home industries: the heading, then the stacking industry cards. */
export function IndustryList() {
  return (
    <section className="bg-white pt-[clamp(3.5rem,2.5rem+4vw,7rem)]">
      <div className="shell pb-10 lg:pb-14">
        <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">
          APi makes film that <RotatingWord words={["heals.", "protects.", "enhances.", "beautifies."]} className="text-primary" />
        </h2>
      </div>
      <IndustryStack />
    </section>
  );
}
