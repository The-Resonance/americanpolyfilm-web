import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { REVIEW } from "@/lib/review";
import { PAGES, MENUS } from "@/lib/wireframe-pages";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { ReviewBoard, type ReviewGroup } from "@/components/review/review-board";

export const metadata: Metadata = { title: "Review the site", robots: { index: false, follow: false } };

// Same order as the site menu, so the checklist reads like the nav.
const ORDER = ["Home", ...MENUS];

export default function ReviewPage() {
  // On staging only until the team approves it for the client link (Dec 20).
  if (!REVIEW) notFound();
  const navs = [...ORDER, ...Array.from(new Set(PAGES.map((p) => p.nav))).filter((n) => !ORDER.includes(n))];
  const groups: ReviewGroup[] = navs
    .map((name) => ({ name: name === "Home" ? "Homepage" : name, pages: PAGES.filter((p) => p.nav === name).map((p) => ({ label: p.label, path: p.path })) }))
    .filter((g) => g.pages.length);
  return (
    <>
      <PageIntro
        question=""
        title="Review the site, page by page."
        lede="Every page starts red. Open it, read it through, then mark it as reviewed and it turns green. Everyone on your team sees the same progress."
      />
      {/* keep-color: red and green stay visible in wireframe mode */}
      <Section className="keep-color">
        <ReviewBoard groups={groups} />
      </Section>
    </>
  );
}
