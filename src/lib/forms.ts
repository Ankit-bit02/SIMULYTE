export const inquiryTypes = ["Product inquiry", "Request a demo", "Technical support", "Partnership", "Academic collaboration", "General inquiry"];
export const industries = ["Civil and structural engineering", "Construction and infrastructure", "Hydropower and energy", "Geotechnical engineering", "Mechanical engineering", "Academic and research", "Government and public sector", "Other"];
export const applications = ["Building frame analysis", "Seismic response", "Teaching and coursework", "Research", "Design review", "Other"];
export const products = ["Structural Simulation Platform", "Academic licence", "Custom simulation development"];
export const countries = ["Nepal", "India", "Bangladesh", "Bhutan", "Sri Lanka", "Pakistan", "China", "Japan", "Australia", "United Kingdom", "United States", "Other"];

export interface ContactPayload {
  kind: "contact";
  name: string; email: string; organization: string; jobTitle: string;
  country: string; inquiry: string; message: string;
}
export interface DemoPayload {
  kind: "demo";
  name: string; organization: string; email: string;
  industry: string; application: string; product: string; requirements: string;
}
export type FormPayload = ContactPayload | DemoPayload;
export type FieldErrors = Record<string, string>;

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function required(e: FieldErrors, key: string, v: string, label: string) {
  if (!v) e[key] = `Enter ${label}.`;
}
function oneOf(e: FieldErrors, key: string, v: string, list: string[], label: string) {
  if (!v) e[key] = `Choose ${label}.`;
  else if (!list.includes(v)) e[key] = `Choose a valid ${label}.`;
}
function email(e: FieldErrors, v: string) {
  if (!v) e.email = "Enter your work email.";
  else if (!isEmail(v)) e.email = "Enter a valid email address, like name@company.com.";
}

export function validateContact(p: ContactPayload): FieldErrors {
  const e: FieldErrors = {};
  required(e, "name", p.name, "your full name");
  email(e, p.email);
  required(e, "organization", p.organization, "your organization");
  oneOf(e, "country", p.country, countries, "your country");
  oneOf(e, "inquiry", p.inquiry, inquiryTypes, "an inquiry type");
  if (p.message.length < 20) e.message = "Write at least 20 characters so we can help.";
  return e;
}

export function validateDemo(p: DemoPayload): FieldErrors {
  const e: FieldErrors = {};
  required(e, "name", p.name, "your name");
  required(e, "organization", p.organization, "your organization");
  email(e, p.email);
  oneOf(e, "industry", p.industry, industries, "your industry");
  oneOf(e, "application", p.application, applications, "an engineering application");
  oneOf(e, "product", p.product, products, "a product");
  return e;
}

/** Server-side: clean untrusted JSON and validate it. */
export function parsePayload(body: unknown): { ok: true; data: FormPayload } | { ok: false; errors: FieldErrors } {
  const b = (body ?? {}) as Record<string, unknown>;
  if (b.kind === "contact") {
    const data: ContactPayload = {
      kind: "contact", name: str(b.name), email: str(b.email), organization: str(b.organization),
      jobTitle: str(b.jobTitle), country: str(b.country), inquiry: str(b.inquiry), message: str(b.message, 5000),
    };
    const errors = validateContact(data);
    return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
  }
  if (b.kind === "demo") {
    const data: DemoPayload = {
      kind: "demo", name: str(b.name), organization: str(b.organization), email: str(b.email),
      industry: str(b.industry), application: str(b.application), product: str(b.product), requirements: str(b.requirements, 5000),
    };
    const errors = validateDemo(data);
    return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
  }
  return { ok: false, errors: { form: "Unknown form type." } };
}