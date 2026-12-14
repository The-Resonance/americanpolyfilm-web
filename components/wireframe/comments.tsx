"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, List, MessageSquarePlus, Trash2, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Reply = { name: string; text: string; at: string };
type C = { id: string; anchor: string; ax: number; ay: number; px: number; py: number; name: string; text: string; at: string; resolved?: boolean; replies?: Reply[] };
type Draft = { anchor: string; ax: number; ay: number; px: number; py: number };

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

function place(c: { anchor: string; ax: number; ay: number; px: number; py: number }) {
  try {
    const el = c.anchor ? document.querySelector(c.anchor) : null;
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.width || r.height) return { x: r.left + scrollX + c.ax * r.width, y: r.top + scrollY + c.ay * r.height };
    }
  } catch {}
  return { x: c.px, y: c.py };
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
  const [, setTick] = useState(0);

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
    load();
    const id = setInterval(load, 20000);
    return () => clearInterval(id);
  }, [load]);

  /* Pins follow the layout as images load and sections animate */
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 800);
    const r = () => setTick((t) => t + 1);
    addEventListener("resize", r);
    return () => {
      clearInterval(id);
      removeEventListener("resize", r);
    };
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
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

  const drop = (e: React.MouseEvent) => {
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find((el) => !root.current?.contains(el) && el !== document.documentElement && el !== document.body);
    const px = e.clientX + scrollX;
    const py = e.clientY + scrollY;
    if (hit) {
      const r = hit.getBoundingClientRect();
      setDraft({ anchor: selectorFor(hit), ax: r.width ? (e.clientX - r.left) / r.width : 0, ay: r.height ? (e.clientY - r.top) / r.height : 0, px, py });
    } else setDraft({ anchor: "", ax: 0, ay: 0, px, py });
    setText("");
    setOpen(null);
    setMode(false);
  };

  const post = async () => {
    if (!draft || !text.trim()) return;
    remember();
    await send("POST", { ...draft, vw: innerWidth, name: name.trim() || "Guest", text });
    setDraft(null);
    setText("");
  };

  const active = list.filter((c) => !c.resolved);
  const docW = typeof document !== "undefined" ? document.documentElement.scrollWidth : 0;

  return (
    <div ref={root} className="wf-comments">
      {mode ? <div className="fixed inset-0 z-[70] cursor-crosshair bg-ink/5" onClick={drop} aria-hidden /> : null}

      {/* Pins, in page coordinates */}
      <div className="pointer-events-none absolute left-0 top-0 z-[75] h-0 w-full">
        {list.map((c, i) =>
          c.resolved && open !== c.id ? null : (
            <Pin key={c.id} n={i + 1} pos={place(c)} active={open === c.id} resolved={c.resolved} docW={docW} onClick={() => setOpen(open === c.id ? null : c.id)}>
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
          <Pin n={list.length + 1} pos={{ x: draft.px, y: draft.py }} active docW={docW}>
            <div className="w-[min(18rem,calc(100vw-2rem))] border border-border bg-background p-3 text-left shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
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
      <div className="fixed bottom-4 right-4 z-[80] flex gap-1.5">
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

function Pin({ n, pos, active, resolved, docW, onClick, children }: { n: number; pos: { x: number; y: number }; active?: boolean; resolved?: boolean; docW: number; onClick?: () => void; children?: React.ReactNode }) {
  const right = pos.x > docW - 300;
  return (
    <div className="pointer-events-auto absolute" style={{ left: pos.x, top: pos.y }}>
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
      {children ? <div className={cn("absolute top-5", right ? "right-0" : "left-0")}>{children}</div> : null}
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
