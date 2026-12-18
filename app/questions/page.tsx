import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { REVIEW } from "@/lib/review";
import { openQuestions } from "@/lib/open-questions";

export const metadata: Metadata = { title: "Open questions", robots: { index: false, follow: false } };

export default function QuestionsPage() {
  // Team only: lives on staging, not on the client link.
  if (!REVIEW) notFound();
  return (
    <div className="wfx shell">
      <div className="intro">
        <h1>Open questions for the API team</h1>
        <p className="lede">From John&apos;s placeholder copy doc. Every Confirm tag on the site points to one of these, so we can settle them in one review.</p>
      </div>
      <ol className="border-t border-border">
        {openQuestions.map((q, i) => (
          <li id={`q${i + 1}`} key={q} className="grid scroll-mt-28 grid-cols-[3.5rem_1fr] gap-4 border-b border-border py-5">
            <span className="font-mono text-[0.75rem] text-muted-foreground">Q{i + 1}</span>
            <span className="text-[1.0625rem] leading-[1.5]">{q}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
