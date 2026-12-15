import type { Metadata } from "next";
import { H01Split } from "@/components/hero-lab/h01-split";
import { H02Stacked } from "@/components/hero-lab/h02-stacked";
import { H03Centered } from "@/components/hero-lab/h03-centered";
import { H04PhotoWords } from "@/components/hero-lab/h04-photo-words";
import { H05GlyphWords } from "@/components/hero-lab/h05-glyph-words";
import { H06BigNumber } from "@/components/hero-lab/h06-big-number";
import { H07Datasheet } from "@/components/hero-lab/h07-datasheet";
import { H08Drawing } from "@/components/hero-lab/h08-drawing";
import { H09Bento } from "@/components/hero-lab/h09-bento";
import { H10Selector } from "@/components/hero-lab/h10-selector";
import { H11Terminal } from "@/components/hero-lab/h11-terminal";
import { WordLab } from "@/components/hero-lab/word-lab";
import { LabFrame } from "@/components/hero-lab/lab-frame";

export const metadata: Metadata = { title: "Hero options", robots: { index: false } };

const options = [
  { n: "11", name: "Footage band, rolling word", refs: "Aeye", why: "The footage runs as a band on top; the industry word rolls up in blue. Live on the home page.", C: H11Terminal },
  { n: "01", name: "Split with spec band", refs: "QScale and the manufacturer site", why: "Words on white, footage in its own frame, the numbers on a blue band. What is live now.", C: H01Split },
  { n: "02", name: "Type first, wide strip", refs: "Glide", why: "The headline owns the top at full width; the footage becomes a short cinematic strip under it.", C: H02Stacked },
  { n: "03", name: "Centered, word in a blue block", refs: "Reducto and the highlighted word blocks", why: "The industry word sits in a solid blue block like a highlighter. Calm and confident.", C: H03Centered },
  { n: "04", name: "Photos between the words", refs: "Womena", why: "Small plant photos set in the line, the second one changing with the industry word.", C: H04PhotoWords },
  { n: "05", name: "Glyph between the words", refs: "Let's Work Together", why: "One blue tile with a line drawing that changes with the industry. Uses the site's own glyphs.", C: H05GlyphWords },
  { n: "06", name: "The range as the hero", refs: "the prosthetics site", why: "1 to 40 mil set huge on electric blue; the promise and footage beside it.", C: H06BigNumber },
  { n: "07", name: "Spec sheet", refs: "Built on Method and Ordiva", why: "The right half is a ruled datasheet with the footage at its head. Speaks engineer.", C: H07Datasheet },
  { n: "08", name: "Drawn roll in a panel", refs: "the blueprint robot arm", why: "Our animated roll drawing instead of a photo. Ownable and works before the shoot.", C: H08Drawing },
  { n: "09", name: "Ruled grid", refs: "the design study brand grid", why: "Promise, footage, numbers and the sample ask, each in its own cell of one grid.", C: H09Bento },
  { n: "10", name: "Pick your industry", refs: "Pipe", why: "The word cycles, and a list beside it lets a buyer jump to their own industry and see its photo.", C: H10Selector },
];

export default function HeroLab() {
  return (
    <div className="brand-preview">
      <div className="shell py-12">
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-muted-foreground">Home hero · 10 options · full color</p>
        <h1 className="display mt-3 max-w-[24ch] text-[length:var(--fs-h2)] leading-[1.04]">Pick a hero. Every one keeps the type John approved and never sets text over an image.</h1>
        <ol className="mt-8 flex flex-wrap gap-2">
          {options.map((o) => (
            <li key={o.n}>
              <a href={`#h${o.n}`} className="inline-flex h-9 items-center border border-border px-3 text-[0.875rem] hover:border-ink">
                <span className="num mr-2 text-primary">{o.n}</span>
                {o.name}
              </a>
            </li>
          ))}
        </ol>
      </div>
      <LabFrame n="W" name="How the industry word changes" refs="six motion studies" why="Same headline, six ways to swap the word. Pick a letter and it goes on the home hero.">
        <WordLab />
      </LabFrame>
      {options.map(({ n, name, refs, why, C }) => (
        <LabFrame key={n} n={n} name={name} refs={refs} why={why}>
          <C />
        </LabFrame>
      ))}
    </div>
  );
}
