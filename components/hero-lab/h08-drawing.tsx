import { RollScene } from "@/components/illustrations/roll-scene";
import { RotatingWord } from "@/components/blocks/rotating-word";
import { CtaRow } from "./cta-row";
import { SpecBand } from "./spec-band";
import { sub, words } from "./data";

/* A drawn roll of film in its own blue panel instead of a photo: technical, ownable, no footage needed. */
export function H08Drawing() {
  return (
    <div className="bg-white">
      <div className="shell grid gap-10 py-14 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-center lg:col-span-6">
          <h1 className="display text-[clamp(2.125rem,1.1rem+4.2vw,5rem)] leading-[1.02] tracking-[-0.03em]">
            TPU film for <RotatingWord words={words.map((w) => w + ",")} className="text-primary" />
            <span className="block">made to order in the size you&nbsp;need.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[length:var(--fs-lead)] leading-[1.5] text-muted-foreground">{sub}</p>
          <CtaRow className="mt-9" />
        </div>
        <div className="lg:col-span-6">
          <RollScene className="h-full min-h-[22rem]" />
        </div>
      </div>
      <div className="bg-brand"><SpecBand className="shell py-8" /></div>
    </div>
  );
}
