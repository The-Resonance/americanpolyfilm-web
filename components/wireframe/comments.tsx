"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, List, MessageSquarePlus, Trash2, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Reply = { name: string; text: string; at: string };
type C = { id: string; anchor: string; hint?: string; ax: number; ay: number; px: number; py: number; name: string; text: string; at: string; resolved?: boolean; replies?: Reply[] };
type Draft = { anchor: string; hint?: string; ax: number; ay: number; px: number; py: number; menu?: string };

/* A stable path to an element, so a pin stays on the thing it was dropped on. */
function selectorFor(el: Element): string {
  const parts: string[] = [];
  let node: Element | null = el;
  while (node && node !== document.body) {
    if (node.id) {
      parts.unshift(`#${CSS.escape(node.id)}`);
      return parts.join(">");
    }
    const tag = node.tagName.toLowerCase();
    const parent: Element | null = node.parentElement;
    const same = parent ? [...parent.children].filter((c) => c.tagName === node!.tagName) : [];
    parts.unshift(`${tag}:nth-of-type(${same.indexOf(node) + 1})`);
    node = parent;
  }
  return `body>${parts.join(">")}`;
}

type Spec = { anchor: string; hint?: string; ax: number; ay: number; px: number; py: number };

const norm = (t: string | null | undefined) => (t ?? "").replace(/\s+/g, " ").trim();

/* The words on the element a pin was dropped on, so the pin can find it again if the layout changes. */
export function hintFor(el: Element) {
  return norm(el.textContent).slice(0, 80);
}

/*
 * Find the element a pin belongs to. The CSS path comes first; if it now
 * points at something with different words (the page changed), look for the
 * element of the same kind that still carries the words it was dropped on.
 */
const found = new Map<string, { el: Element | null; t: number }>();
function target(c: Spec): Element | null {
  const key = c.anchor + "|" + (c.hint ?? "");
  const cached = found.get(key);
  if (cached && (cached.el ? cached.el.isConnected : performance.now() - cached.t < 1000)) return cached.el;
  let el: Element | null = null;
  try {
    el = c.anchor ? document.querySelector(c.anchor) : null;
  } catch {}
  if (c.hint && (!el || !norm(el.textContent).startsWith(c.hint.slice(0, 40)))) {
    const tag = c.anchor.split(">").pop()?.split(":")[0] || "*";
    const alt = [...document.querySelectorAll(`main ${tag}, header ${tag}, footer ${tag}`)].find((n) => norm(n.textContent).startsWith(c.hint!.slice(0, 40)));
    if (alt) el = alt;
  }
  found.set(key, { el, t: performance.now() });
  return el;
}

/*
 * Where a pin sits right now, in viewport coordinates, and whether it can be
 * seen: it is hidden when its element is off screen, hidden, or clipped away
 * by a carousel or any other box that cuts its content off.
 */
function locate(c: Spec): { x: number; y: number; shown: boolean } {
  const el = target(c);
  if (el) {
    const r = el.getBoundingClientRect();
    if (r.width || r.height) {
      const x = r.left + c.ax * r.width;
      const y = r.top + c.ay * r.height;
      let shown = y > -20 && y < innerHeight + 20 && x > -20 && x < innerWidth + 20;
      for (let n: Element | null = el; shown && n && n !== document.body; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) === 0) shown = false;
        else if (n !== el && (cs.overflowX !== "visible" || cs.overflowY !== "visible" || cs.clipPath !== "none")) {
          const b = n.getBoundingClientRect();
          if (x < b.left - 2 || x > b.right + 2 || y < b.top - 2 || y > b.bottom + 2) shown = false;
        }
      }
      if (shown && covered(el, x, y)) shown = false;
      return { x, y, shown };
    }
    return { x: 0, y: 0, shown: false };
  }
  const x = c.px - scrollX;
  const y = c.py - scrollY;
  return { x, y, shown: y > -20 && y < innerHeight + 20 };
}

/* Is something solid (the header, the next stacking card) sitting over this point of the element? */
function covered(el: Element, x: number, y: number) {
  for (const top of document.elementsFromPoint(x, y)) {
    if (top === el || el.contains(top) || top.contains(el)) return false;
    if (top.closest(".wf-comments")) continue;
    if (top.tagName === "IMG" || top.tagName === "VIDEO") return true;
    const m = getComputedStyle(top).backgroundColor.match(/rgba?\(([^)]+)\)/);
    const a = m ? Number(m[1].split(/[ ,/]+/).filter(Boolean)[3] ?? 1) : 0;
    if (a >= 0.5) return true;
  }
  return false;
}

/* Page position, for jumping to a pin from the list */
function place(c: Spec) {
  const p = locate(c);
  return { x: p.x + scrollX, y: p.y + scrollY };
}

const ago = (iso: string) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(iso).toLocaleDateString();
};

/**
 * Review comments on the wireframes, like comments on a Claude artifact: turn
 * on Comment, tap anything on the page to drop a numbered pin, write a note.
 * Everyone with the link sees the pins; they can reply, resolve or delete.
 */
export function Comments() {
  const path = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const [list, setList] = useState<C[]>([]);
  const [mode, setMode] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [panel, setPanel] = useState(false);
  const [name, setName] = useState("");
  const [known, setKnown] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const n = localStorage.getItem("wf-name") ?? "";
      setName(n);
      setKnown(Boolean(n));
    } catch {}
  }, []);

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/comments?path=${encodeURIComponent(path)}`, { cache: "no-store" });
      if (r.ok) setList(await r.json());
    } catch {}
  }, [path]);

  useEffect(() => {
    setDraft(null);
    setOpen(null);
    // Pages opened inside a frame (QA passes, previews) never read comments.
    if (window.self !== window.top) return;
    load();
    // No timed polling: it used up the Blob store's monthly limit (Dec 18).
    // Comments refresh when the tab comes back into view, and after each save.
    const onShow = () => {
      if (document.visibilityState === "visible") load();
    };
    document.addEventListener("visibilitychange", onShow);
    return () => document.removeEventListener("visibilitychange", onShow);
  }, [load]);

  /*
   * Pins are glued to their element every frame, so they ride along with
   * scrolling, sticky and pinned sections and carousels, and drop out of
   * sight when their element does.
   */
  const specs = useRef(new Map<string, Spec>());
  useEffect(() => {
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const pins = root.current?.querySelectorAll<HTMLElement>("[data-pin]");
      if (!pins) return;
      for (const pin of pins) {
        const spec = specs.current.get(pin.dataset.pin!);
        if (!spec) continue;
        const p = locate(spec);
        const keep = pin.dataset.active === "true";
        pin.style.transform = `translate3d(${Math.round(p.x)}px, ${Math.round(p.y)}px, 0)`;
        pin.style.visibility = p.shown || keep ? "visible" : "hidden";
        // The note box sits under its pin but always stays fully on screen, 16px from each edge.
        const w = Math.min(288, innerWidth - 32);
        pin.style.setProperty("--dx", `${Math.round(Math.min(Math.max(p.x, 16), innerWidth - 16 - w) - p.x)}px`);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      // isTrusted: our own Escape that closes the menus after a drop must not cancel the new note.
      if (e.key === "Escape" && e.isTrusted) {
        setMode(false);
        setDraft(null);
        setOpen(null);
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  const send = async (method: string, body: object) => {
    setBusy(true);
    try {
      const r = await fetch("/api/comments", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path, ...body }) });
      if (r.ok) setList(await r.json());
    } finally {
      setBusy(false);
    }
  };

  const saveName = (n: string) => setName(n);
  const remember = () => {
    if (!name.trim()) return;
    setKnown(true);
    try {
      localStorage.setItem("wf-name", name.trim());
    } catch {}
  };

  const drop = (e: { clientX: number; clientY: number }) => {
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find((el) => !root.current?.contains(el) && el !== document.documentElement && el !== document.body);
    const px = e.clientX + scrollX;
    const py = e.clientY + scrollY;
    if (hit) {
      const r = hit.getBoundingClientRect();
      // A note dropped inside a menu says which item, since the menu closes after.
      const inMenu = hit.closest("#mega-panel, [role=dialog], header nav");
      const item = hit.closest("a, button") ?? hit;
      setDraft({ menu: inMenu ? norm((item as HTMLElement).innerText.split("\n").find((l) => l.trim()) ?? "").slice(0, 60) : undefined, anchor: selectorFor(hit), hint: hintFor(hit), ax: r.width ? (e.clientX - r.left) / r.width : 0, ay: r.height ? (e.clientY - r.top) / r.height : 0, px, py });
    } else setDraft({ anchor: "", ax: 0, ay: 0, px, py });
    setText("");
    setOpen(null);
    setMode(false);
    // Close any open menu (desktop dropdown or the phone menu sheet) so the note box can take focus.
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
  };
  const dropRef = useRef(drop);
  useEffect(() => {
    dropRef.current = drop;
  });

  /*
   * Commenting works on everything, the menus included: instead of a sheet over
   * the page, the next click anywhere is caught before the page sees it, so
   * hover still opens the dropdowns and a tap inside an open menu drops a pin
   * there instead of following the link.
   */
  useEffect(() => {
    const mine = (t: EventTarget | null) => t instanceof Node && !!root.current?.contains(t);
    // The comment buttons stay usable over the open phone menu: the menu never hears their taps.
    const guard = (e: PointerEvent) => {
      if (mine(e.target)) e.stopPropagation();
    };
    window.addEventListener("pointerdown", guard, true);
    if (!mode) return () => window.removeEventListener("pointerdown", guard, true);
    const swallow = (e: Event) => {
      if (mine(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
    };
    const click = (e: MouseEvent) => {
      if (mine(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      dropRef.current(e);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMode(false);
    document.documentElement.classList.add("wf-commenting");
    window.addEventListener("pointerdown", swallow, true);
    window.addEventListener("mousedown", swallow, true);
    window.addEventListener("click", click, true);
    window.addEventListener("keydown", esc);
    return () => {
      document.documentElement.classList.remove("wf-commenting");
      window.removeEventListener("pointerdown", guard, true);
      window.removeEventListener("pointerdown", swallow, true);
      window.removeEventListener("mousedown", swallow, true);
      window.removeEventListener("click", click, true);
      window.removeEventListener("keydown", esc);
    };
  }, [mode]);

  const post = async () => {
    if (!draft || !text.trim()) return;
    remember();
    const { menu, ...spec } = draft;
    await send("POST", { ...spec, vw: innerWidth, name: name.trim() || "Guest", text: menu ? `[Menu: ${menu}] ${text}` : text });
    setDraft(null);
    setText("");
  };

  const active = list.filter((c) => !c.resolved);

  return (
    <div ref={root} className="wf-comments">
      {mode ? <div className="pointer-events-none fixed inset-0 z-[70] bg-ink/5" aria-hidden /> : null}

      {/* Pins, in viewport coordinates, moved every frame */}
      <div className="pointer-events-none fixed left-0 top-0 z-[75] h-0 w-0">
        {list.map((c, i) =>
          c.resolved && open !== c.id ? null : (
            <Pin key={c.id} id={c.id} spec={c} specs={specs.current} n={c.resolved ? i + 1 : active.indexOf(c) + 1} active={open === c.id} resolved={c.resolved} onClick={() => setOpen(open === c.id ? null : c.id)}>
              {open === c.id ? (
                <Thread
                  c={c}
                  name={name}
                  known={known}
                  busy={busy}
                  onName={saveName}
                  onClose={() => setOpen(null)}
                  onReply={(t) => {
                    remember();
                    send("POST", { replyTo: c.id, name: name.trim() || "Guest", text: t });
                  }}
                  onResolve={() => send("PATCH", { id: c.id, resolved: !c.resolved })}
                  onDelete={() => {
                    setOpen(null);
                    send("DELETE", { id: c.id });
                  }}
                />
              ) : null}
            </Pin>
          ),
        )}
        {draft ? (
          <Pin id="draft" spec={draft} specs={specs.current} n={list.length + 1} active>
            <div className="w-[min(18rem,calc(100vw-2rem))] border border-border bg-background p-3 text-left shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
              {draft.menu ? <p className="mb-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted-foreground">Menu: {draft.menu}</p> : null}
              {!known ? <input value={name} onChange={(e) => saveName(e.target.value)} placeholder="Your name" className="mb-2 h-9 w-full border border-border bg-background px-2 text-[0.875rem] focus:border-ink focus:outline-none" /> : null}
              <textarea
                autoFocus
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) post();
                }}
                placeholder="Leave a comment"
                rows={3}
                className="w-full resize-none border border-border bg-background p-2 text-[0.9375rem] leading-snug focus:border-ink focus:outline-none"
              />
              <div className="mt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setDraft(null)} className="h-9 px-3 text-[0.875rem] text-muted-foreground">
                  Cancel
                </button>
                <button type="button" disabled={!text.trim() || busy} onClick={post} className="h-9 bg-ink px-4 text-[0.875rem] text-white disabled:opacity-40">
                  Comment
                </button>
              </div>
            </div>
          </Pin>
        ) : null}
      </div>

      {/* List of this page's comments */}
      {panel ? (
        <aside className="fixed bottom-20 right-4 z-[80] flex max-h-[min(70vh,32rem)] w-[min(22rem,calc(100vw-2rem))] flex-col border border-border bg-background shadow-[0_8px_30px_rgba(0,0,0,0.14)]">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em]">Comments on this page</p>
            <button type="button" aria-label="Close" onClick={() => setPanel(false)} className="grid size-8 place-items-center">
              <X data-keep-icon className="size-4" strokeWidth={1.5} />
            </button>
          </div>
          <ol className="overflow-y-auto">
            {list.length === 0 ? <li className="px-4 py-6 text-[0.875rem] text-muted-foreground">No comments yet. Tap Comment, then tap anything on the page.</li> : null}
            {list.map((c, i) => (
              <li key={c.id} className="border-b border-border last:border-b-0">
                <button
                  type="button"
                  onClick={() => {
                    const p = place(c);
                    scrollTo({ top: Math.max(0, p.y - innerHeight / 3), behavior: "smooth" });
                    setOpen(c.id);
                    if (innerWidth < 768) setPanel(false);
                  }}
                  className={cn("flex w-full gap-3 px-4 py-3 text-left", c.resolved && "opacity-45")}
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink font-mono text-[0.6875rem] text-white">{i + 1}</span>
                  <span className="min-w-0">
                    <span className="block text-[0.8125rem] text-muted-foreground">
                      {c.name} · {ago(c.at)}
                      {c.resolved ? " · resolved" : ""}
                      {c.replies?.length ? ` · ${c.replies.length} repl${c.replies.length === 1 ? "y" : "ies"}` : ""}
                    </span>
                    <span className="line-clamp-2 block text-[0.9375rem] leading-snug">{c.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </aside>
      ) : null}

      {/* Toolbar */}
      <div className="pointer-events-auto fixed bottom-4 right-4 z-[80] flex gap-1.5">
        <button
          type="button"
          onClick={() => setPanel((p) => !p)}
          aria-label="Show comments"
          className="flex h-11 items-center gap-2 border border-border bg-background px-3 text-[0.875rem] shadow-[0_4px_16px_rgba(0,0,0,0.1)]"
        >
          <List data-keep-icon className="size-4" strokeWidth={1.5} />
          <span className="num font-mono">{active.length}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setMode((m) => !m);
            setDraft(null);
            setOpen(null);
          }}
          aria-pressed={mode}
          className={cn("flex h-11 items-center gap-2 px-4 text-[0.875rem] shadow-[0_4px_16px_rgba(0,0,0,0.14)]", mode ? "bg-white text-ink ring-1 ring-ink" : "bg-ink text-white")}
        >
          <MessageSquarePlus data-keep-icon className="size-4" strokeWidth={1.5} />
          {mode ? "Tap the page" : "Comment"}
        </button>
      </div>
    </div>
  );
}

function Pin({ id, spec, specs, n, active, resolved, onClick, children }: { id: string; spec: Spec; specs: Map<string, Spec>; n: number; active?: boolean; resolved?: boolean; onClick?: () => void; children?: React.ReactNode }) {
  specs.set(id, spec);
  useEffect(() => () => void specs.delete(id), [id, specs]);
  return (
    <div data-pin={id} data-active={active ? "true" : "false"} className="group/pin pointer-events-auto absolute left-0 top-0 will-change-transform" style={{ visibility: "hidden" }}>
      <button
        type="button"
        onClick={onClick}
        aria-label={`Comment ${n}`}
        className={cn(
          "-translate-x-1/2 -translate-y-1/2 grid size-7 place-items-center rounded-full rounded-bl-none border-2 border-white font-mono text-[0.75rem] shadow-[0_2px_8px_rgba(0,0,0,0.25)] transition-transform",
          active ? "scale-110 bg-brand text-white" : resolved ? "bg-muted text-muted-foreground" : "bg-ink text-white",
        )}
      >
        {n}
      </button>
      {children ? <div className="absolute left-[var(--dx,0px)] top-5">{children}</div> : null}
    </div>
  );
}

function Thread({ c, name, known, busy, onName, onClose, onReply, onResolve, onDelete }: { c: C; name: string; known: boolean; busy: boolean; onName: (n: string) => void; onClose: () => void; onReply: (t: string) => void; onResolve: () => void; onDelete: () => void }) {
  const [reply, setReply] = useState("");
  return (
    <div className="w-[min(18rem,calc(100vw-2rem))] border border-border bg-background text-left shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <div className="flex gap-1">
          <button type="button" onClick={onResolve} className="flex h-8 items-center gap-1.5 px-2 text-[0.8125rem]">
            <Check data-keep-icon className="size-3.5" strokeWidth={1.75} />
            {c.resolved ? "Reopen" : "Resolve"}
          </button>
          <button type="button" onClick={onDelete} aria-label="Delete comment" className="grid size-8 place-items-center text-muted-foreground">
            <Trash2 data-keep-icon className="size-3.5" strokeWidth={1.5} />
          </button>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="grid size-8 place-items-center">
          <X data-keep-icon className="size-4" strokeWidth={1.5} />
        </button>
      </div>
      <div className="max-h-64 overflow-y-auto px-3 py-3">
        {[{ name: c.name, text: c.text, at: c.at }, ...(c.replies ?? [])].map((m, i) => (
          <div key={i} className={i ? "mt-3 border-t border-border pt-3" : ""}>
            <p className="text-[0.8125rem] text-muted-foreground">
              <span className="text-foreground">{m.name}</span> · {ago(m.at)}
            </p>
            <p className="mt-1 whitespace-pre-wrap text-[0.9375rem] leading-snug">{m.text}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-border p-3">
        {!known ? <input value={name} onChange={(e) => onName(e.target.value)} placeholder="Your name" className="mb-2 h-9 w-full border border-border bg-background px-2 text-[0.875rem] focus:border-ink focus:outline-none" /> : null}
        <div className="flex gap-2">
          <input
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && reply.trim()) {
                onReply(reply);
                setReply("");
              }
            }}
            placeholder="Reply"
            className="h-9 min-w-0 flex-1 border border-border bg-background px-2 text-[0.875rem] focus:border-ink focus:outline-none"
          />
          <button
            type="button"
            disabled={!reply.trim() || busy}
            onClick={() => {
              onReply(reply);
              setReply("");
            }}
            className="h-9 bg-ink px-3 text-[0.875rem] text-white disabled:opacity-40"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
