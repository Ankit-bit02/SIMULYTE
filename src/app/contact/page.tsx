import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForms } from "@/components/ContactForms";
import { PageHero } from "@/components/PageHero";
import { site } from "@/config/site";
import { sectionY } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Contact and demo",
  description: "Contact the team or request a demo of the Structural Simulation Platform.",
};

const next = [
  "We read your message and reply within two working days.",
  "For demos, we agree a time and a model to show.",
  "We walk through the platform on that model.",
];

export default function ContactPage() {
  const rows: [string, string][] = [
    ["Email", site.email],
    ["Phone", site.phone],
    ["Office", site.address],
    ["Hours", "Sun–Fri, 10:00–17:00 NPT"],
  ];

  return (
    <>
      <PageHero
        title="Contact and demo requests"
        lead="Tell us what you want to simulate. We reply within two working days."
      />

      <section className={`shell grid items-start gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16 ${sectionY}`}>
        <div className="min-w-0 rounded-[14px] border border-rule bg-white p-6 md:p-8">
          <Suspense fallback={<p className="text-soft">Loading form…</p>}>
            <ContactForms />
          </Suspense>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold">Reach us</h2>
          <dl className="mt-4 border-t border-rule">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 border-b border-rule py-3.5 text-[15px]">
                <dt className="text-soft">{k}</dt>
                <dd className="break-words">
                  {k === "Email" ? (
                    <a href={`mailto:${v}`} className="text-accent hover:underline">{v}</a>
                  ) : k === "Phone" ? (
                    <a href={`tel:${v.replace(/\s/g, "")}`} className="hover:text-accent">{v}</a>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[13px] text-soft">Contact details are placeholders until the company&apos;s details are final.</p>

          <h2 className="mt-12 text-lg font-semibold">What happens next</h2>
          <ol className="mt-4 border-t border-rule">
            {next.map((t, i) => (
              <li key={t} className="flex gap-4 border-b border-rule py-3.5 text-[15px] text-body">
                <span className="font-mono text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                {t}
              </li>
            ))}
          </ol>
        </aside>
      </section>
    </>
  );
}