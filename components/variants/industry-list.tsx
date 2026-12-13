import { MobilePicker as IndustryPicker } from "@/components/blocks/industry-mobile";
/** Home industries: the heading, then the pinned photo scroll. */
export function IndustryList() {
  return (
    <section className="section-y bg-white">
      <div className="shell">
        <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">Where our film ends up.</h2>
        <div className="mt-10 lg:mt-16">
          <IndustryPicker />
        </div>
      </div>
    </section>
  );
}
