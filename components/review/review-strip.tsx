"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PAGES } from "@/lib/wireframe-pages";
import type { ReviewStatus } from "@/app/api/review/route";

const TOTAL = PAGES.length;

/**
 * The client's review strip on top of every page (Dec 20): how many pages are
 * reviewed, and a button to mark this one. Same state as the /review checklist.
 */
export function ReviewStrip() {
  const pathname = usePathname();
  const [status, setStatus] = useState<ReviewStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/api/review", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((s: ReviewStatus) => live && setStatus(s))
      .catch(() => live && setFailed(true));
    setOpen(false);
    return () => {
      live = false;
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target as Element).closest(".rv-left-wrap")) setOpen(false);
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const page = PAGES.find((p) => p.path === pathname);
  const done = status ? PAGES.filter((p) => status[p.path]).length : 0;
  const reviewed = page && status ? Boolean(status[page.path]) : false;
  const left = status ? PAGES.filter((p) => !status[p.path]) : [];

  const toggle = async () => {
    if (!page) return;
    setBusy(true);
    try {
      const res = await fetch("/api/review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path: page.path, reviewed: !reviewed }) });
      if (!res.ok) throw new Error();
      setStatus(await res.json());
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="wf-review rv-strip" role="region" aria-label="Site review">
      <span className="rv-left" aria-live="polite">
        <b>Site review</b>
        <span className="rv-count">
          {status ? (
            <>
              <span className="rv-long">{done} of {TOTAL} pages reviewed</span>
              <span className="rv-short">{done}/{TOTAL} reviewed</span>
            </>
          ) : failed ? (
            "Couldn't load"
          ) : (
            "Loading…"
          )}
        </span>
        <span className="rv-bar" aria-hidden>
          <span style={{ width: `${Math.round((done / TOTAL) * 100)}%` }} />
        </span>
      </span>
      <span className="rv-right">
        {page && status ? (
          <button type="button" onClick={toggle} disabled={busy} className={reviewed ? "rv-btn is-done" : "rv-btn"} aria-pressed={reviewed}>
            <span className="rv-dot" aria-hidden />
            <span>{busy ? "Saving…" : reviewed ? <>Page reviewed<span className="rv-long">. Undo</span></> : <>Mark <span className="rv-long">this page </span>reviewed</>}</span>
          </button>
        ) : null}
        {status ? (
          <span className="rv-left-wrap">
            <button type="button" className="rv-menu" aria-expanded={open} aria-controls="rv-pending" onClick={() => setOpen((o) => !o)}>
              {left.length ? `${left.length} left` : "All done"} <span aria-hidden>▾</span>
            </button>
            {open ? (
              <div id="rv-pending" className="rv-pop">
                <p className="rv-pop-head">{left.length ? "Pages still to review" : "Every page is reviewed."}</p>
                {left.length ? (
                  <ul>
                    {left.map((p) => (
                      <li key={p.path}>
                        <Link href={p.path} aria-current={p.path === pathname ? "page" : undefined}>
                          <span className="rv-dot" aria-hidden />
                          {p.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <Link href="/review" className="rv-pop-all">See the full checklist</Link>
              </div>
            ) : null}
          </span>
        ) : null}
      </span>
    </div>
  );
}
