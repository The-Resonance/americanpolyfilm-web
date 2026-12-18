"use client";

import { usePathname } from "next/navigation";
import { PAGES } from "@/lib/wireframe-pages";
import { REVIEW } from "@/lib/review";

/** The strip on top of every page that says this is a wireframe and links to the IA. */
export function ReviewBar() {
  const pathname = usePathname();
  // The client link shows no review strip at all (Dec 18).
  if (!REVIEW) return null;
  const page = PAGES.find((p) => p.path === pathname);
  const name = pathname === "/site-ia" ? "Site IA" : pathname === "/wireframes" ? "All pages" : pathname === "/questions" ? "Open questions" : page?.label ?? "Page";
  return (
    <div className="wf-review" role="region" aria-label="Wireframe review">
      <span className="wf-crumb"><b>Wireframes</b> · {name}</span>
      <nav aria-label="Wireframes">
        <a href="/wireframes">All pages</a>
        <a href="/site-ia">Site IA</a>
        <a href="/questions">Questions</a>
      </nav>
    </div>
  );
}
