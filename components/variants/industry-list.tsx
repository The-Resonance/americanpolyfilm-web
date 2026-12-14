import { IndustryStack } from "@/components/blocks/industry-stack";

/** Home industries: the heading, then the stacking industry cards. */
export function IndustryList() {
  return (
    <section className="section-y bg-white">
      <div className="shell">
        <h2 className="display border-t border-border pt-6 text-[length:var(--fs-h2)] leading-[1.04]">Where our film ends up.</h2>
        <div className="mt-10 lg:mt-14">
          <IndustryStack />
        </div>
      </div>
    </section>
  );
}
