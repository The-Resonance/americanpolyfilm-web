import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { REVIEW } from "@/lib/review";
import { MENUS, byNav } from "@/lib/wireframe-pages";

export const metadata: Metadata = { title: "All pages", robots: { index: false, follow: false } };

export default function Page() {
  // Team only: lives on staging, not on the client link.
  if (!REVIEW) notFound();
  const navs = ["Home", ...MENUS, "Start your project"];
  return (
    <div className="wfx shell">
      <div className="intro">
        <h1>Wireframes</h1>
        <p className="lede">Structure only. Gray boxes stand in for photos and video so we can agree on what each page says, and in what order, before design.{REVIEW ? <> Start with the <a href="/site-ia">Site IA</a>.</> : null}</p>
      </div>
      {navs.map((nav) => (
        <section className="ix" key={nav}>
          <h2>{nav}</h2>
          <ul>
            {byNav(nav).map((p) => (
              <li className="ix-row" key={p.path}>
                <a href={p.path}>{p.label}</a>
                <span className="ix-state"><small>{p.path}</small><i className="st">{p.template}</i></span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
