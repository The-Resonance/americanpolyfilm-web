"use client";

import { useId, useRef, useState } from "react";
import { AlertCircle, Paperclip, X } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { contact } from "@/lib/site";
import { SpecTicket, type TicketRow } from "@/components/elements/spec-ticket";
import { cn } from "@/lib/utils";
import { Confirm } from "@/components/wireframe/confirm";

type Status = "idle" | "sending" | "sent";
type Errors = Partial<Record<"name" | "email", string>>;

const grades = ["Polyether", "Polyester", "Aliphatic", "Not sure yet"] as const;
const projectTypes = ["New product", "Replacing a current film"] as const;
const exposure = ["Indoor", "Outdoor", "Both"] as const;
const unitSystems = ["Imperial", "Metric"] as const;
// Paul, Dec 23: buyers can enter the numbers in metric.
const units = {
  Imperial: { thk: "mil", wid: "in", wt: "lb", thk2: "1 to 40 mil", thk2Long: "1 to 40 mil. A mil is a thousandth of an inch.", wid2: "Up to about 100 in", wid2Long: "Up to about 100 in." },
  Metric: { thk: "µm", wid: "mm", wt: "kg", thk2: "25 µm to 1 mm", thk2Long: "25 microns to 1 mm.", wid2: "Up to about 2,500 mm", wid2Long: "Up to about 2,500 mm." },
} as const;

const MAX_FILE = 25 * 1024 * 1024;

/**
 * The guided intake: what the film goes into first, then the numbers if known,
 * then where to send the quote. Only name and work email are required.
 *
 * Not connected to a backend yet. On submit it validates, shows the sending
 * state and the confirmation, and says plainly that nothing was sent.
 */
export function SpecForm({ compact }: { compact?: boolean }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [grade, setGrade] = useState<string>("");
  const [project, setProject] = useState<string>("");
  const [where, setWhere] = useState<string>("");
  const [sample, setSample] = useState(true);
  const [system, setSystem] = useState<string>("Imperial");
  const u = units[system as keyof typeof units];
  const [ref, setRef] = useState("");
  const [rows, setRows] = useState<TicketRow[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const next: Errors = {};
    if (!name) next.name = "Add your name so we know who to reply to.";
    if (!email) next.email = "Add a work email for the quote.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "That email looks incomplete. Check it and try again.";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const field = (k: string) => String(data.get(k) ?? "").trim();
    const withUnit = (v: string, unit: string) => {
      if (!v) return "Open";
      const n = Number(v.replace(/,/g, ""));
      return `${Number.isFinite(n) ? n.toLocaleString("en-US") : v} ${unit}`;
    };
    setRows([
      { label: "Application", value: field("application") || "Not described yet" },
      { label: "Thickness", value: withUnit(field("thickness"), u.thk) },
      { label: "Width", value: withUnit(field("width"), u.wid) },
      { label: "First order", value: withUnit(field("firstOrder"), u.wt) },
      { label: "Color", value: field("color") || "Open" },
      { label: "Hardness", value: withUnit(field("durometer"), "Shore A") },
      { label: "Sample", value: sample ? "Yes, please" : "Not this time" },
    ]);
    setStatus("sending");
    window.setTimeout(() => {
      const d = new Date();
      const pad = (n: number) => String(n).padStart(2, "0");
      setRef(`API ${String(d.getFullYear()).slice(-2)} ${pad(d.getMonth() + 1)}${pad(d.getDate())} ${pad(d.getSeconds())}`);
      setStatus("sent");
    }, 900);
  };

  const onFile = (f: File | null) => {
    setFileError(null);
    if (f && f.size > MAX_FILE) {
      setFileError("That file is over 25 MB. Send a smaller one, or email it to us.");
      setFile(null);
      return;
    }
    setFile(f);
  };

  if (status === "sent") {
    return (
      <div className="on-ink bg-ink p-6 text-ink-foreground md:p-12" role="status">
        <h3 className="display text-[length:var(--step-4)]">Thanks. It&apos;s with the team.</h3>
        <SpecTicket className="mt-8" reference={ref} rows={rows} />
        <ul className="mt-10 flex flex-col gap-3 text-[1.0625rem] text-ink-muted">
          <li>Your quote states the minimum, the price and the lead time.</li>
          {sample ? <li>You asked for a sample. In-stock film ships within two business days.</li> : null}
          <li>
            Need it sooner? Call{" "}
            <a href={contact.phoneHref} className="num text-ink-foreground underline underline-offset-4">
              {contact.phone}
            </a>
            .
          </li>
        </ul>
        <p className="mt-8 border-t border-ink-line pt-6 text-[0.875rem] text-ink-muted">
          Prototype build. This form isn&apos;t connected yet, so nothing was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            formRef.current?.reset();
            setFile(null);
          }}
          className="mt-8 font-medium text-ink-foreground underline underline-offset-4 transition-colors hover:text-primary"
        >
          Start another spec
        </button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="paper bg-white shadow-[inset_0_0_0_1px_var(--border)]">
      {hasErrors ? (
        <div ref={summaryRef} tabIndex={-1} className="flex gap-3 border-b border-destructive/30 bg-destructive/5 px-8 py-5 text-destructive md:px-12" role="alert">
          <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
          <p>Two things are needed to send this: your name and a work email.</p>
        </div>
      ) : null}

      <fieldset className="border-b border-border p-8 md:p-12">
        <legend className="sr-only">The film</legend>
        <Step n="01" title="The film" hint="What the film needs to do matters more than a finished spec. Leave blank anything you don't know yet." />
        <div className="mt-8 grid gap-6">
          <TextArea
            id={`${id}-app`}
            name="application"
            label="What will you use the film for?"
            placeholder={
              compact
                ? "For example: a single use surgical drape that sits against skin and gets RF welded."
                : "For example: a single use surgical drape that sits against skin and gets RF welded. Or: a prototype soft gripper for a robotics lab."
            }
          />
          {/* The full form carries John's longer helper lines (Dec 18), so it runs two columns; Home keeps its three. */}
          <Choice legend="Units" name="units" options={unitSystems} value={system} onChange={setSystem} />
          <div className={cn("grid gap-6", compact ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
            <NumberField id={`${id}-thk`} name="thickness" label="Thickness" unit={u.thk} hint={compact ? u.thk2 : u.thk2Long} />
            <NumberField id={`${id}-wid`} name="width" label="Width" unit={u.wid} hint={compact ? u.wid2 : u.wid2Long} />
            <div className={compact ? "" : "sm:col-span-2"}>
              <NumberField id={`${id}-qty`} name="firstOrder" label="First order" unit={u.wt} hint={compact ? "Leave blank for a sample" : "Just want a sample? Leave this blank."} />
            </div>
          </div>
          {/* Color and durometer, from the Dec 6 creative brief: for buyers who already know them. Optional. */}
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField id={`${id}-color`} name="color" label="Color" />
            <NumberField id={`${id}-dur`} name="durometer" label="Hardness (durometer)" unit="Shore A" hint={compact ? undefined : "Not sure? Describe how it should feel in the first box."} />
          </div>
        </div>
      </fieldset>

      {!compact ? (
        <fieldset className="border-b border-border p-8 md:p-12">
          <legend className="sr-only">Grade, volume and timing</legend>
          <Step n="02" title="Grade, volume and timing" hint="Optional. It helps us size your first run." />
          <div className="mt-8 grid gap-8">
            <Choice legend="New product or replacing a film?" name="project" options={projectTypes} value={project} onChange={setProject} />
            <Choice legend="Grade" name="grade" options={grades} value={grade} onChange={setGrade} />
            <Choice legend="Indoor or outdoor" name="exposure" options={exposure} value={where} onChange={setWhere} />
            <div className="grid gap-6 sm:grid-cols-2">
              <NumberField id={`${id}-yr`} name="yearly" label="Yearly estimate" unit={u.wt} />
              <TextField id={`${id}-need`} name="neededBy" label="Needed by" type="date" hint="The date you need film in hand." />
            </div>
          </div>
        </fieldset>
      ) : null}

      <fieldset className="border-b border-border p-8 md:p-12">
        <legend className="sr-only">Drawing and sample</legend>
        <Step n={compact ? "02" : "03"} title="Drawing and sample" />
        <div className="mt-8 grid gap-6">
          <div>
            <label
              htmlFor={`${id}-file`}
              className={cn(
                "flex cursor-pointer flex-col gap-2 border border-dashed border-input bg-background px-6 py-7 transition-colors hover:border-primary focus-within:border-primary",
                fileError && "border-destructive",
              )}
            >
              <span className="flex items-center gap-3 font-medium">
                <Paperclip aria-hidden className="size-4" strokeWidth={1.75} />
                {file ? file.name : "Attach a drawing or spec sheet"}
              </span>
              <span className="text-[0.875rem] text-muted-foreground">PDF, DWG, DXF, STEP or an image, up to 25 MB. No drawing yet? That&apos;s normal.</span>
              <input
                id={`${id}-file`}
                name="drawing"
                type="file"
                accept=".pdf,.dwg,.dxf,.step,.stp,image/*"
                className="sr-only"
                onChange={(e) => onFile(e.target.files?.[0] ?? null)}
              />
            </label>
            {file ? (
              <button type="button" onClick={() => onFile(null)} className="mt-2 inline-flex items-center gap-1.5 text-[0.875rem] text-muted-foreground hover:text-foreground">
                <X aria-hidden className="size-3.5" /> Remove file
              </button>
            ) : null}
            {fileError ? <p className="mt-2 text-[0.875rem] text-destructive">{fileError}</p> : null}
          </div>
          <label className="flex cursor-pointer items-start gap-4">
            <input
              type="checkbox"
              name="sample"
              checked={sample}
              onChange={(e) => setSample(e.target.checked)}
              className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]"
            />
            <span>
              <span className="font-medium">Send me a sample too</span>
              <span className="block text-[0.875rem] text-muted-foreground">About two square yards of in-stock film, shipped within two business days.</span>
            </span>
          </label>
        </div>
      </fieldset>

      <fieldset className="p-8 md:p-12">
        <legend className="sr-only">Where should we send the quote?</legend>
        <Step n={compact ? "03" : "04"} title="Where should we send the quote?" hint="Only name and work email are required." />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <TextField id={`${id}-name`} name="name" label="Name" required error={errors.name} autoComplete="name" />
          <TextField
            id={`${id}-email`}
            name="email"
            label="Work email"
            type="email"
            required
            error={errors.email}
            autoComplete="email"
            hint={compact ? undefined : <>A school or lab email works too.<Confirm q={14} /></>}
          />
          <TextField id={`${id}-co`} name="company" label={compact ? "Company" : "Company or organization"} autoComplete="organization" className="sm:col-span-2" />
        </div>
        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "sending"}
            aria-busy={status === "sending"}
            className="inline-flex h-14 min-w-[220px] items-center justify-center gap-3 bg-primary pl-8 pr-7 font-medium text-primary-foreground transition-colors duration-200 hover:bg-ink active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <Spinner className="size-4" /> Sending
              </>
            ) : (
              "Start your project"
            )}
          </button>
        </div>
      </fieldset>
    </form>
  );
}

function Step({ n, title, hint }: { n: string; title: string; hint?: string }) {
  return (
    // John (Dec 18): the 01, 02… step numbers read as noise, so they're gone.
    <div data-step={n}>
      <div>
        <p className="text-[length:var(--fs-lead)] leading-snug">{title}</p>
        {hint ? <p className="mt-1.5 text-[0.875rem] text-muted-foreground">{hint}</p> : null}
      </div>
    </div>
  );
}

const inputCls =
  "h-12 w-full border border-input bg-background px-4 text-base transition-colors placeholder:text-muted-foreground/80 hover:border-foreground/40 focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[invalid=true]:border-destructive";

function TextField({
  id,
  name,
  label,
  type = "text",
  required,
  error,
  autoComplete,
  className,
  hint,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
  className?: string;
  hint?: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[0.875rem] font-medium">
        {label}
        {required ? <span className="text-primary"> *</span> : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        aria-required={required}
        className={inputCls}
      />
      {hint ? <p className="text-[0.875rem] text-muted-foreground">{hint}</p> : null}
      {error ? (
        <p id={`${id}-err`} className="flex items-center gap-2 text-[0.875rem] text-destructive">
          <AlertCircle aria-hidden className="size-4" strokeWidth={1.75} />
          {error}
        </p>
      ) : null}
    </div>
  );
}

function NumberField({ id, name, label, unit, hint }: { id: string; name: string; label: string; unit: string; hint?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[0.875rem] font-medium">
        {label}
      </label>
      <div className="relative">
        <input id={id} name={name} inputMode="decimal" className={cn(inputCls, "num pr-12 font-mono")} aria-describedby={hint ? `${id}-hint` : undefined} />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[0.875rem] text-muted-foreground">{unit}</span>
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="text-[0.875rem] text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function TextArea({ id, name, label, placeholder }: { id: string; name: string; label: string; placeholder?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[0.875rem] font-medium">
        {label}
      </label>
      <textarea id={id} name={name} rows={4} placeholder={placeholder} className={cn(inputCls, "h-auto py-3 leading-relaxed")} />
    </div>
  );
}

function Choice({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-[0.875rem] font-medium">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={cn(
              "inline-flex h-11 cursor-pointer items-center border px-4 text-[0.875rem] transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
              value === o ? "border-ink bg-ink text-ink-foreground" : "border-input bg-background hover:border-foreground/50",
            )}
          >
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
