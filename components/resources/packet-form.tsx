"use client";

import { useId, useState } from "react";
import { AlertCircle } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent";

/**
 * The supplier packet request. Three fields, validated inline. Not connected to
 * a backend yet: the sent state says so plainly, like the spec form.
 */
export function PacketForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "").trim();
    const email = String(d.get("email") ?? "").trim();
    const company = String(d.get("company") ?? "").trim();
    const next: Record<string, string> = {};
    if (!name) next.name = "Add your name.";
    if (!email) next.email = "Add a work email so we can send the packet.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "That email looks incomplete.";
    if (!company) next.company = "Add your company, so the packet is addressed to it.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 900);
  };

  if (status === "sent") {
    return (
      <div className="on-ink bg-ink p-8 text-ink-foreground md:p-10" role="status">
        <h3 className="display text-[length:var(--fs-h2)] leading-[1.08]">The packet is on its way.</h3>
        <p className="mt-5 leading-[1.6] text-ink-muted">A person at American Polyfilm sends it within one business day, addressed to your company.</p>
        <p className="mt-8 border-t border-ink-line pt-6 text-[0.875rem] text-ink-muted">Prototype build. This form isn&apos;t connected yet, so nothing was sent.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-medium underline underline-offset-4 transition-colors hover:text-primary">
          Request another
        </button>
      </div>
    );
  }

  const input = (name: string, label: React.ReactNode, type = "text", autoComplete?: string) => (
    <div className="grid gap-2">
      <label htmlFor={`${id}-${name}`} className="font-medium">
        {label}
      </label>
      <input
        id={`${id}-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${id}-${name}-err` : undefined}
        className={cn(
          " h-12 bg-background px-4 text-[1.0625rem] shadow-[inset_0_0_0_1px_var(--input)] outline-none transition-shadow focus:shadow-[inset_0_0_0_1.5px_var(--brand)]",
          errors[name] && "shadow-[inset_0_0_0_1.5px_var(--destructive)]",
        )}
      />
      {errors[name] ? (
        <p id={`${id}-${name}-err`} className="flex items-center gap-2 text-[0.875rem] text-destructive">
          <AlertCircle aria-hidden className="size-4" strokeWidth={1.75} />
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 bg-card p-8 shadow-[inset_0_0_0_1px_var(--border)] md:p-10">
      {input("name", "Name", "text", "name")}
      {input("email", "Work email", "email", "email")}
      {input("company", "Company", "text", "organization")}
      {input("grade", <>Which grade or product is this for? <span className="font-normal text-muted-foreground">Optional</span></>)}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 inline-flex h-14 items-center justify-center gap-3 bg-primary px-8 font-medium text-primary-foreground transition-colors duration-200 hover:bg-ink active:translate-y-px disabled:opacity-70"
      >
        {status === "sending" ? <Spinner className="size-4" /> : null}
        {status === "sending" ? "Sending" : "Send me the packet"}
      </button>
      <p className="text-[0.875rem] leading-[1.5] text-muted-foreground">We use your email to send the packet and answer your questions about it. Nothing else.</p>
    </form>
  );
}
