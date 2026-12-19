"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  applications, countries, industries, inquiryTypes, products,
  validateContact, validateDemo, type ContactPayload, type DemoPayload, type FieldErrors,
} from "@/lib/forms";
import { site } from "@/config/site";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "done"; reference: string; delivered: boolean }
  | { state: "error"; message: string };

const input =
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20";
const submitBtn =
  "inline-flex min-h-12 items-center rounded-full bg-navy px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(1,59,112,.8)] transition-colors hover:bg-[#02305c] disabled:opacity-60";

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && <span className="text-soft"> *</span>}
      </label>
      {children}
      {error && <p id={`${id}-err`} className="text-[13px] text-red-700">{error}</p>}
    </div>
  );
}

function Select({ id, value, onChange, options, error }: { id: string; value: string; onChange: (v: string) => void; options: string[]; error?: string }) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-err` : undefined}
      className={`${input} ${error ? "border-red-600" : "border-field"} ${value ? "" : "text-soft"}`}
    >
      <option value="">Choose…</option>
      {options.map((o) => <option key={o} className="text-fg">{o}</option>)}
    </select>
  );
}

async function submit(payload: ContactPayload | DemoPayload): Promise<{ ok: true; reference: string; delivered: boolean } | { ok: false; errors?: FieldErrors; message?: string }> {
  try {
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (res.ok && data.ok) return { ok: true, reference: data.reference, delivered: data.delivered };
    return { ok: false, errors: data.errors };
  } catch {
    return { ok: false, message: "We could not reach the server. Check your connection and try again." };
  }
}

function Result({ status, what }: { status: Status; what: string }) {
  if (status.state === "done") {
    return (
      <div role="status" className="rounded-lg border border-[#BBE5CB] bg-[#ECFDF3] px-4 py-3.5 text-[15px] text-[#14532D]">
        <b className="font-medium">Your {what} was received (reference <span className="font-mono">{status.reference}</span>).</b>
        <br />
        {status.delivered
          ? "Our team will reply within two working days."
          : <>We couldn&apos;t forward it automatically, so please also email <b className="font-medium">{site.email}</b> to make sure it reaches us.</>}
      </div>
    );
  }
  if (status.state === "error") {
    return <div role="alert" className="rounded-lg border border-[#F5C2BC] bg-[#FEF2F1] px-4 py-3.5 text-[15px] text-[#7F1D1D]">{status.message}</div>;
  }
  return null;
}

function ContactForm() {
  const empty: ContactPayload = { kind: "contact", name: "", email: "", organization: "", jobTitle: "", country: "", inquiry: "", message: "" };
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const set = (k: keyof ContactPayload) => (val: string) => { setV((s) => ({ ...s, [k]: val })); setErrors((e) => ({ ...e, [k]: "" })); };
  const cls = (k: string) => `${input} ${errors[k] ? "border-red-600" : "border-field"}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = { ...v, name: v.name.trim(), email: v.email.trim(), organization: v.organization.trim(), message: v.message.trim() };
    const errs = validateContact(trimmed);
    setErrors(errs);
    if (Object.keys(errs).length) {
      e.currentTarget.querySelector<HTMLElement>(`#c_${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus({ state: "sending" });
    const r = await submit(trimmed);
    if (r.ok) { setStatus({ state: "done", reference: r.reference, delivered: r.delivered }); setV(empty); }
    else if (r.errors) { setErrors(r.errors); setStatus({ state: "error", message: "Please correct the highlighted fields." }); }
    else setStatus({ state: "error", message: r.message ?? "Something went wrong. Try again." });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c_name" label="Full name" required error={errors.name}>
          <input id="c_name" autoComplete="name" value={v.name} onChange={(e) => set("name")(e.target.value)} aria-invalid={!!errors.name} className={cls("name")} />
        </Field>
        <Field id="c_email" label="Work email" required error={errors.email}>
          <input id="c_email" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email")(e.target.value)} aria-invalid={!!errors.email} className={cls("email")} />
        </Field>
        <Field id="c_organization" label="Organization" required error={errors.organization}>
          <input id="c_organization" autoComplete="organization" value={v.organization} onChange={(e) => set("organization")(e.target.value)} aria-invalid={!!errors.organization} className={cls("organization")} />
        </Field>
        <Field id="c_jobTitle" label="Job title">
          <input id="c_jobTitle" autoComplete="organization-title" value={v.jobTitle} onChange={(e) => set("jobTitle")(e.target.value)} className={cls("jobTitle")} />
        </Field>
        <Field id="c_country" label="Country" required error={errors.country}>
          <Select id="c_country" value={v.country} onChange={set("country")} options={countries} error={errors.country} />
        </Field>
        <Field id="c_inquiry" label="Inquiry type" required error={errors.inquiry}>
          <Select id="c_inquiry" value={v.inquiry} onChange={set("inquiry")} options={inquiryTypes} error={errors.inquiry} />
        </Field>
      </div>
      <Field id="c_message" label="Message" required error={errors.message}>
        <textarea id="c_message" rows={6} value={v.message} onChange={(e) => set("message")(e.target.value)} aria-invalid={!!errors.message} className={cls("message")} />
      </Field>
      <div>
        <button type="submit" disabled={status.state === "sending"} className={submitBtn}>
          {status.state === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>
      <Result status={status} what="message" />
    </form>
  );
}

function DemoForm() {
  const empty: DemoPayload = { kind: "demo", name: "", organization: "", email: "", industry: "", application: "", product: "", requirements: "" };
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const set = (k: keyof DemoPayload) => (val: string) => { setV((s) => ({ ...s, [k]: val })); setErrors((e) => ({ ...e, [k]: "" })); };
  const cls = (k: string) => `${input} ${errors[k] ? "border-red-600" : "border-field"}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = { ...v, name: v.name.trim(), email: v.email.trim(), organization: v.organization.trim(), requirements: v.requirements.trim() };
    const errs = validateDemo(trimmed);
    setErrors(errs);
    if (Object.keys(errs).length) {
      e.currentTarget.querySelector<HTMLElement>(`#d_${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus({ state: "sending" });
    const r = await submit(trimmed);
    if (r.ok) { setStatus({ state: "done", reference: r.reference, delivered: r.delivered }); setV(empty); }
    else if (r.errors) { setErrors(r.errors); setStatus({ state: "error", message: "Please correct the highlighted fields." }); }
    else setStatus({ state: "error", message: r.message ?? "Something went wrong. Try again." });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="d_name" label="Name" required error={errors.name}>
          <input id="d_name" autoComplete="name" value={v.name} onChange={(e) => set("name")(e.target.value)} aria-invalid={!!errors.name} className={cls("name")} />
        </Field>
        <Field id="d_organization" label="Organization" required error={errors.organization}>
          <input id="d_organization" autoComplete="organization" value={v.organization} onChange={(e) => set("organization")(e.target.value)} aria-invalid={!!errors.organization} className={cls("organization")} />
        </Field>
        <Field id="d_email" label="Work email" required error={errors.email}>
          <input id="d_email" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email")(e.target.value)} aria-invalid={!!errors.email} className={cls("email")} />
        </Field>
        <Field id="d_industry" label="Industry" required error={errors.industry}>
          <Select id="d_industry" value={v.industry} onChange={set("industry")} options={industries} error={errors.industry} />
        </Field>
        <Field id="d_application" label="Engineering application" required error={errors.application}>
          <Select id="d_application" value={v.application} onChange={set("application")} options={applications} error={errors.application} />
        </Field>
        <Field id="d_product" label="Product interest" required error={errors.product}>
          <Select id="d_product" value={v.product} onChange={set("product")} options={products} error={errors.product} />
        </Field>
      </div>
      <Field id="d_requirements" label="Additional requirements">
        <textarea id="d_requirements" rows={5} value={v.requirements} onChange={(e) => set("requirements")(e.target.value)}
          placeholder="Building type, model size, analysis you need, preferred dates" className={`${cls("requirements")} placeholder:text-faint`} />
      </Field>
      <div>
        <button type="submit" disabled={status.state === "sending"} className={submitBtn}>
          {status.state === "sending" ? "Sending…" : "Request demo"}
        </button>
      </div>
      <Result status={status} what="demo request" />
    </form>
  );
}

export function ContactForms() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const demo = params.get("tab") === "demo";

  const tab = (isDemo: boolean) =>
    router.replace(isDemo ? `${pathname}?tab=demo` : pathname, { scroll: false });

  return (
    <div>
      <div role="tablist" aria-label="Form type" className="mb-8 inline-flex gap-1 rounded-lg border border-rule bg-subtle p-1">
        {([["Contact us", false], ["Request a demo", true]] as const).map(([label, isDemo]) => (
          <button
            key={label}
            role="tab"
            type="button"
            aria-selected={demo === isDemo}
            onClick={() => tab(isDemo)}
            className={`min-h-9 rounded-md px-4 text-sm transition-colors ${
              demo === isDemo ? "bg-white font-medium text-fg shadow-[0_1px_2px_rgba(16,24,40,.08)]" : "text-soft hover:text-fg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {demo ? <DemoForm /> : <ContactForm />}
    </div>
  );
}