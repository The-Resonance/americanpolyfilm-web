"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { pages } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ActionLink } from "@/components/site/action-link";

type Option = { id: string; label: string };
type Question = { id: "market" | "light" | "faces" | "breathe" | "feel"; title: string; help: string; options: Option[]; multi?: boolean };

const questions: Question[] = [
  {
    id: "market",
    title: "What will the film be used for?",
    help: "Pick the closest one. It sets a starting point, not a final answer.",
    options: [
      { id: "medical", label: "A medical device or product" },
      { id: "industrial", label: "An industrial part" },
      { id: "textile", label: "A fabric laminate or garment" },
      { id: "inflatable", label: "An inflatable or a bladder" },
      { id: "other", label: "Something else, or a research project" },
    ],
  },
  {
    id: "light",
    title: "Is the project for outdoor or indoor use?",
    help: "Some film yellows in sunlight over time. If it has to stay clear outdoors, that changes the grade.",
    options: [
      { id: "clear-uv", label: "Outdoors, and it has to stay clear" },
      { id: "outdoor", label: "Outdoors, but clarity doesn't matter" },
      { id: "indoor", label: "Indoors" },
    ],
  },
  {
    id: "faces",
    title: "What does it have to stand up to?",
    help: "Pick everything that applies.",
    multi: true,
    options: [
      { id: "moisture", label: "Moisture, humidity or skin" },
      { id: "cold", label: "Cold, and staying flexible in it" },
      { id: "chemical", label: "Fuels, solvents or oils" },
      { id: "wear", label: "Tearing, puncture or wear" },
    ],
  },
  {
    id: "breathe",
    title: "Should moisture vapor pass through it?",
    help: "A breathable film lets water vapor out but keeps liquid out, like a rain jacket. A barrier film keeps both in.",
    options: [
      { id: "breathe", label: "Yes, it has to breathe" },
      { id: "barrier", label: "No, it's a barrier" },
      { id: "unsure", label: "Not sure yet" },
    ],
  },
  {
    id: "feel",
    title: "How should it feel?",
    help: "We make film on the Shore A hardness scale, which runs from soft and rubbery to firm.",
    options: [
      { id: "soft", label: "Soft, close to skin" },
      { id: "middle", label: "Somewhere in the middle" },
      { id: "tough", label: "Tough and firm" },
    ],
  },
];

type Answers = Partial<Record<Exclude<Question["id"], "faces">, string>> & { faces?: string[] };

const grades = {
  polyether: {
    name: "Polyether TPU",
    lines: ["Resists hydrolysis and stays flexible at low temperatures.", "Polyether welds easily."],
  },
  polyester: {
    name: "Polyester TPU",
    lines: ["High tear and puncture resistance, and it stands up to fuels and solvents.", "Laminated to a fabric, it makes the fabric weldable."],
  },
  aliphatic: {
    name: "Aliphatic TPU",
    lines: ["UV stable and optically clear. It doesn't yellow or degrade under UV light."],
  },
} as const;

/** A starting point, worked out only from the grade lines APi already publishes. */
function recommend(a: Answers) {
  let grade: keyof typeof grades = "polyether";
  const why: string[] = [];
  const faces = a.faces ?? [];
  if (a.light === "clear-uv") {
    grade = "aliphatic";
    why.push("It has to stay clear in sunlight.");
  } else if (faces.includes("chemical") || faces.includes("wear")) {
    grade = "polyester";
    if (faces.includes("chemical")) why.push("It has to stand up to fuels, solvents or oils.");
    if (faces.includes("wear")) why.push("Tearing, puncture and abrasion are a risk.");
    if (faces.includes("moisture")) why.push("Polyester breaks down over time in high humidity, so ask about polyether too.");
  } else {
    grade = "polyether";
    if (faces.includes("cold")) why.push("It has to stay flexible in the cold.");
    if (faces.includes("moisture") || !faces.length) why.push("It lives with moisture, humidity or skin.");
  }
  if (a.market === "textile" && grade !== "polyester") why.push("For a fabric laminate, ask about polyester too: it makes the fabric weldable.");

  const hardness =
    a.feel === "soft"
      ? { band: "The low 70s", note: "The lower end feels soft against skin." }
      : a.feel === "tough"
        ? { band: "The upper end, toward 95", note: "Tougher, with more puncture, abrasion and chemical resistance." }
        : { band: "The middle of 70 to 95", note: "Samples at two hardnesses are the quickest way to settle it." };

  const breathe =
    a.breathe === "breathe"
      ? "Ask for a breathable, high MVTR film. We make them for medical and textile programs."
      : a.breathe === "barrier"
        ? "A barrier film. Gauge does most of the work, so put a thickness on the spec."
        : "Leave it open on the spec. We'll recommend once we know what the product does.";

  const finish =
    a.market === "medical"
      ? "Clear or frosted is usual. If it's for medical packaging, ask about matte flat die film."
      : "Clear, frosted or matte. Matte comes off the flat die line, up to 30 inches wide.";

  return { grade: grades[grade], why, hardness, breathe, finish };
}

/**
 * Element 05 in use: the grade picker. Five questions, one at a time, then a
 * starting point built only from lines APi already publishes about each grade.
 * It is a starting point, not a spec, and it says so.
 */
export function FilmFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const reduce = useReducedMotion();
  const done = step >= questions.length;
  const result = useMemo(() => (done ? recommend(answers) : null), [done, answers]);
  const q = questions[Math.min(step, questions.length - 1)];

  const picked = (id: string) => (q.multi ? (answers.faces ?? []).includes(id) : answers[q.id as Exclude<Question["id"], "faces">] === id);
  const pick = (id: string) => {
    if (q.multi) {
      setAnswers((a) => {
        const cur = a.faces ?? [];
        return { ...a, faces: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
      });
      return;
    }
    setAnswers((a) => ({ ...a, [q.id]: id }));
    setStep((s) => s + 1);
  };

  const anim = reduce
    ? {}
    : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 }, transition: { duration: 0.35, ease: [0.2, 0.7, 0.2, 1] as const } };

  return (
    <div className="bg-card p-6 shadow-[inset_0_0_0_1px_var(--border)] sm:p-10 md:p-14">
      <div className="flex items-center justify-between gap-6">
        <div className="flex gap-1.5" aria-hidden>
          {questions.map((_, i) => (
            <span key={i} className={cn("h-1 w-6 transition-colors duration-300 sm:w-12", i < step ? "bg-brand" : i === step ? "bg-foreground" : "bg-border")} />
          ))}
        </div>
        <p className="num whitespace-nowrap font-mono text-[0.875rem] text-muted-foreground" style={{ textWrap: "nowrap" }} aria-live="polite">
          {done ? "Your starting point" : `Question ${step + 1} of ${questions.length}`}
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!done ? (
          <motion.fieldset key={q.id} {...anim} className="mt-10 md:mt-14">
            <legend className="display text-[length:var(--fs-h2)] leading-[1.08]">{q.title}</legend>
            {q.help ? <p className="mt-4 max-w-[52ch] leading-[1.6] text-muted-foreground">{q.help}</p> : null}
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {q.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => pick(o.id)}
                  aria-pressed={picked(o.id)}
                  className={cn(
                    " min-h-16 bg-background px-6 py-4 text-left text-[1.0625rem] font-medium shadow-[inset_0_0_0_1px_var(--input)] transition-[box-shadow,background-color,color,transform] duration-200 hover:bg-accent hover:shadow-[inset_0_0_0_1px_var(--brand)] active:scale-[0.99]",
                    picked(o.id) && "bg-accent shadow-[inset_0_0_0_1.5px_var(--brand)]",
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 empty:hidden">
              {q.multi ? (
                <button
                  type="button"
                  disabled={!(answers.faces ?? []).length}
                  onClick={() => setStep((s) => s + 1)}
                  className="inline-flex h-12 items-center bg-primary px-6 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-primary-foreground transition-opacity disabled:opacity-40"
                >
                  Next
                </button>
              ) : null}
              {step > 0 ? (
                <button type="button" onClick={() => setStep((s) => s - 1)} className="inline-flex items-center gap-2 font-medium text-muted-foreground transition-colors hover:text-foreground">
                  <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
                  Back
                </button>
              ) : null}
            </div>
          </motion.fieldset>
        ) : result ? (
          <motion.div key="result" {...anim} className="mt-10 md:mt-14" role="status">
            <p className="text-muted-foreground">Start with</p>
            <h2 className="display mt-2 text-[length:var(--fs-h1)] leading-[1.02] text-primary">{result.grade.name}</h2>
            <ul className="mt-6 grid gap-2 text-[length:var(--fs-lead)] leading-[1.5]">
              {result.grade.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p className="mt-6 max-w-[56ch] leading-[1.6] text-muted-foreground">Why: {result.why.join(" ")}</p>

            <dl className="mt-12 grid gap-px bg-border sm:grid-cols-3">
              {[
                { k: "Hardness", v: result.hardness.band, n: result.hardness.note },
                { k: "Breathability", v: result.breathe, n: null },
                { k: "Finish", v: result.finish, n: null },
              ].map((r) => (
                <div key={r.k} className="bg-card p-6 first:pl-0 sm:first:pl-0">
                  <dt className="text-[0.875rem] text-muted-foreground">{r.k}</dt>
                  <dd className={cn("mt-2 leading-[1.5]", r.n && "")}>{r.v}</dd>
                  {r.n ? <dd className="mt-2 text-[0.875rem] leading-[1.5] text-muted-foreground">{r.n}</dd> : null}
                </div>
              ))}
            </dl>

            <p className="mt-10 max-w-[60ch] border-l-2 border-brand pl-5 text-[0.875rem] leading-[1.6] text-muted-foreground">
              This is a starting point, not a spec. Our engineers will confirm the grade with you, and a sample will settle what a web page can&apos;t.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <ActionLink href={pages.spec.href} size="lg">
                Start your project
              </ActionLink>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setStep(0);
                }}
                className="inline-flex items-center gap-2 font-medium text-primary"
              >
                <RotateCcw aria-hidden className="size-4" strokeWidth={1.5} />
                <span className="link-underline">Start over</span>
              </button>
              <Link href={pages.films.href} className="font-medium text-muted-foreground transition-colors hover:text-foreground">
                Compare all grades
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
