"use client";

import { SwapBlur, SwapDecode, SwapFlap, SwapRoll, SwapStagger, SwapWipe } from "./word-swaps";
import { words } from "./data";

const list = [
  { n: "A", name: "Roll up", note: "The word slides up out of a mask. Clean, the safest.", C: SwapRoll },
  { n: "B", name: "Soft blur", note: "A calm crossfade with a little blur. The quietest.", C: SwapBlur },
  { n: "C", name: "Letters rise", note: "Each letter rises in turn, like the word being set.", C: SwapStagger },
  { n: "D", name: "Blue wipe", note: "A blue bar sweeps across and uncovers the next word, like film running through.", C: SwapWipe },
  { n: "E", name: "Split flap", note: "Letters flip down like a departures board. Industrial, a little playful.", C: SwapFlap },
  { n: "F", name: "Decode", note: "Letters scramble and lock into the word, like a gauge readout settling.", C: SwapDecode },
];

/* The same headline six times, one way of changing the industry word on each */
export function WordLab() {
  return (
    <div className="bg-white">
      {list.map(({ n, name, note, C }) => (
        <div key={n} className="border-b border-border">
          <div className="shell grid gap-4 py-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-3">
              <p className="display text-[1.375rem] tracking-[-0.015em]"><span className="num mr-3 text-primary">{n}</span>{name}</p>
              <p className="mt-2 max-w-[34ch] text-[0.875rem] leading-[1.5] text-muted-foreground">{note}</p>
            </div>
            <p className="display text-[clamp(2rem,1rem+3.4vw,4.25rem)] leading-[1.04] tracking-[-0.03em] lg:col-span-9">
              TPU film for
              <span className="block"><C words={words} /></span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
