import Link from "next/link";
import { REVIEW } from "@/lib/review";

/**
 * A review flag for a fact John's copy doc marks [CONFIRM]: a small mono tag
 * after the claim that links to that open question on /questions. With a
 * note it stands in for a fact we don't have yet, as in the doc.
 */
export function Confirm({ q, note }: { q: number; note?: string }) {
  // On the client link the questions go to APi from us, so no tags show there.
  if (!REVIEW) return note ? <span className="text-muted-foreground"> {note}</span> : null;
  return (
    <>
      {note ? <span className="text-muted-foreground"> {note} </span> : " "}
      <Link
        href={`/questions#q${q}`}
        className="inline-block whitespace-nowrap border border-current px-1.5 py-px align-middle font-mono text-[0.625rem] uppercase leading-[1.5] tracking-[0.06em] text-muted-foreground no-underline transition-colors hover:text-ink"
      >
        Confirm Q{q}
      </Link>
    </>
  );
}
