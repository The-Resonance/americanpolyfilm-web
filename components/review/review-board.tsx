"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReviewStatus } from "@/app/api/review/route";

export type ReviewGroup = { name: string; pages: { label: string; path: string }[] };

const day = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

/** The client's review checklist: every page starts red and turns green once someone marks it reviewed. */
export function ReviewBoard({ groups }: { groups: ReviewGroup[] }) {
  const [status, setStatus] = useState<ReviewStatus | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/review", { cache: "no-store" });
      if (!res.ok) throw new Error();
      setStatus(await res.json());
      setError("");
    } catch {
      setError("Couldn't load the review status. Refresh the page to try again.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggle = async (path: string, reviewed: boolean) => {
    setBusy(path);
    try {
      const res = await fetch("/api/review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path, reviewed }) });
      if (!res.ok) throw new Error();
      setStatus(await res.json());
      setError("");
    } catch {
      setError("That didn't save. Try again.");
    } finally {
      setBusy(null);
    }
  };

  const total = groups.reduce((n, g) => n + g.pages.length, 0);
  const done = status ? groups.reduce((n, g) => n + g.pages.filter((p) => status[p.path]).length, 0) : 0;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div>
      <div className="border border-border bg-card p-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-[1.0625rem] font-medium" aria-live="polite">
            {status ? `${done} of ${total} pages reviewed` : "Loading…"}
          </p>
          <p className="num font-mono text-[0.875rem] text-muted-foreground">{pct}%</p>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label="Pages reviewed">
          <div className="h-full bg-green-700 transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
        {error ? <p className="mt-3 text-[0.875rem] text-red-700">{error}</p> : null}
      </div>

      <div className="mt-12 space-y-14">
        {groups.map((g) => {
          const gDone = status ? g.pages.filter((p) => status[p.path]).length : 0;
          return (
            <section key={g.name} aria-labelledby={`rv-${g.name}`}>
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                <h2 id={`rv-${g.name}`} className="label text-muted-foreground">{g.name}</h2>
                <span className="num font-mono text-[0.8125rem] text-muted-foreground">
                  {gDone}/{g.pages.length}
                </span>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.pages.map((p) => {
                  const r = status?.[p.path];
                  return (
                    <li
                      key={p.path}
                      className={cn(
                        "flex min-h-[7.5rem] flex-col justify-between gap-4 border-2 p-5 transition-colors",
                        r ? "border-green-700 bg-green-50" : "border-red-600 bg-card",
                      )}
                    >
                      <div>
                        <Link href={p.path} target="_blank" className="text-[1.0625rem] font-medium leading-snug underline-offset-4 hover:underline">
                          {p.label}
                        </Link>
                        <p className={cn("mt-1 text-[0.875rem]", r ? "text-green-800" : "text-red-700")}>
                          {r ? `Reviewed ${day(r.at)}` : "Not reviewed"}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!status || busy === p.path}
                        onClick={() => toggle(p.path, !r)}
                        className={cn(
                          "inline-flex h-10 w-fit items-center gap-2 border px-3 text-[0.875rem] transition-colors",
                          r ? "border-green-700 text-green-800 hover:bg-green-100" : "border-foreground bg-foreground text-background hover:opacity-90",
                        )}
                      >
                        {r ? (
                          <>
                            <Check className="size-4" aria-hidden /> Reviewed. Undo
                          </>
                        ) : busy === p.path ? (
                          "Saving…"
                        ) : (
                          "Mark as reviewed"
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
