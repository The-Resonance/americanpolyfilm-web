import { Section } from "@/components/blocks/section";

/**
 * A slot for one of the four interview videos from the January shoot plan
 * (John's shoot prep doc, Dec 16): the title and the one line it proves on
 * the left, the 16:9 video on the right. A gray placeholder until it's cut.
 */
export function VideoFeature({ title, line, video, tone }: { title: string; line: string; video: string; tone?: "card" }) {
  return (
    <Section tone={tone}>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">{title}</h2>
          <p className="mt-6 max-w-[36ch] text-[1.0625rem] leading-[1.6] text-muted-foreground">{line}</p>
        </div>
        <div data-wf-graphic={video} role="img" aria-label={`Video placeholder: ${video}`} className="relative aspect-video w-full bg-muted lg:col-span-8" />
      </div>
    </Section>
  );
}
