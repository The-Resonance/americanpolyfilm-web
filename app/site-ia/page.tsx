import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { REVIEW } from "@/lib/review";
import { DOC_PAGES, MENUS, PAGES, PLANNED, TEMPLATES, byNav, findPage, type Page, type Planned } from "@/lib/wireframe-pages";

export const metadata: Metadata = { title: "Site IA", robots: { index: false, follow: false } };

function Node({ p }: { p: Page }) {
  return (
    <a className={`node${p.example ? " ex" : ""}`} href={p.path}>
      <b>{p.label}</b>
      <span className="url">{p.path}</span>
      <span className="tmpl">{p.template}{p.example ? " · template example" : ""}</span>
      {DOC_PAGES.has(p.path) ? null : <span className="tmpl not-doc">Planned</span>}
    </a>
  );
}

function Soon({ p }: { p: Planned }) {
  return (
    <div className="node soon">
      <b>{p.label}</b>
      <span className="url">{p.path}</span>
      <span className="tmpl">Not built yet · {p.note}</span>
    </div>
  );
}

const flow = [
  ["Homepage", "Where every visit starts"],
  ["Industry", "Do you make film for my market?"],
  ["Film or Answer", "Can you make my spec, at my quantity?"],
  ["Trust", "Can I defend you to quality and purchasing?"],
  ["Start your project", "Quote and sample"],
];

export default function Page() {
  // The Site IA is for the team only, so it lives on staging, not on the client link.
  if (!REVIEW) notFound();
  const counts = TEMPLATES.map((t) => ({ ...t, n: PAGES.filter((p) => p.template === t.name).length }));
  return (
    <div className="wfx shell">
      <div className="intro">
        <h1>American Polyfilm site architecture</h1>
        <p className="lede">{PAGES.length} pages in {MENUS.length} menus, built from {TEMPLATES.length} page templates. The outlined page in each template is the one to review first; the rest of its pages follow it. {DOC_PAGES.size} pages come from the sitemap in John&apos;s copy doc; the {PAGES.length - DOC_PAGES.size} marked &ldquo;Planned&rdquo; need the client&apos;s yes. The {PLANNED.length} dashed pages are not built yet.</p>
      </div>

      <section className="ia-tree" aria-label="Sitemap">
        <div className="ia-root"><Node p={findPage("/")} /></div>
        <div className="ia-cols">
          {MENUS.map((m) => (
            <div className="ia-col" key={m}>
              <p className="ia-menu">{m}</p>
              {byNav(m).map((p) => <Node key={p.path} p={p} />)}
              {PLANNED.filter((p) => p.nav === m).map((p) => <Soon key={p.path} p={p} />)}
            </div>
          ))}
        </div>
        <div className="ia-goal">
          <p className="ia-menu">Every page ends here</p>
          <Node p={findPage("/send-your-spec")} />
          {PLANNED.filter((p) => p.nav === "Goal").map((p) => <Soon key={p.path} p={p} />)}
        </div>
        <div className="ia-goal">
          <p className="ia-menu">Footer</p>
          <div className="ia-row">{PLANNED.filter((p) => p.nav === "Footer").map((p) => <Soon key={p.path} p={p} />)}</div>
        </div>
      </section>

      <section className="ia-block" aria-labelledby="flow">
        <h2 id="flow">How a buyer moves through it</h2>
        <ol className="ia-flow">{flow.map(([t, q]) => <li key={t}><b>{t}</b><span>{q}</span></li>)}</ol>
        <p className="small">Every page has Start your project in the menu and a closing ask before the footer, so any step can jump straight to the last one.</p>
      </section>

      <section className="ia-block" aria-labelledby="templates">
        <h2 id="templates">Page templates</h2>
        <table className="ia-table">
          <thead><tr><th>Template</th><th>Pages</th><th>Its job</th><th>Review on</th></tr></thead>
          <tbody>
            {counts.map((t) => {
              const ex = PAGES.find((p) => p.template === t.name && p.example);
              return <tr key={t.name}><td><b>{t.name}</b></td><td>{t.n}</td><td>{t.what}</td><td>{ex ? <a href={ex.path}>{ex.label}</a> : null}</td></tr>;
            })}
          </tbody>
        </table>
      </section>

      <section className="ia-block" aria-labelledby="open">
        <h2 id="open">To align on</h2>
        <ul className="plain">
          <li>Are these the right {MENUS.length} menus, in this order?</li>
          <li>Is anything missing, or anything we should cut for launch?</li>
          <li>Does Compare stay public, including the Argotec page?</li>
          <li>Do the free tools live under Resources, or get their own menu?</li>
          <li>The {PAGES.length - DOC_PAGES.size} planned pages: keep, merge or cut for launch?</li>
        </ul>
        <p className="small">Facts still to confirm with APi are tagged on the pages and listed on <a href="/questions" style={{ textDecoration: "underline" }}>Open questions</a>.</p>
      </section>
    </div>
  );
}
