import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForms } from "@/components/ContactForms";
import { PageHero } from "@/components/PageHero";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact and demo",
  description: "Contact the team or request a demo of the Structural Simulation Platform.",
};

export default function ContactPage() {
  const rows: [string, string][] = [
    ["Email", site.email],
    ["Phone", site.phone],
    ["Office", site.address],
    ["Hours", "Sunday to Friday, 10:00 to 17:00 NPT"],
  ];

  return (
    <main>
      <PageHero
        title="Contact and demo requests"
        lead="Tell us what you want to simulate. Forms are checked on submission; email delivery will be connected before launch."
      />

      <section className="band">
        <div className="wrap grid items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Suspense fallback={<p className="text-mute">Loading form…</p>}>
            <ContactForms />
          </Suspense>

          <aside className="rounded-[18px] border border-line bg-white p-[26px]">
            <h2 className="text-[21px] font-bold">Reach us</h2>
            <table className="mt-3 w-full border-collapse text-[15px]">
              <tbody>
                {rows.map(([k, v]) => (
                  <tr key={k}>
                    <td className="border-b border-line py-3 pr-4 text-mute">{k}</td>
                    <td className="border-b border-line py-3">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-[13px] text-mute">Contact details are placeholders until the company&apos;s details are final.</p>

            <h2 className="mt-7 text-[21px] font-bold">What happens next</h2>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-mute">
              <li>We read your message and reply within two working days.</li>
              <li>For demos, we agree a time and a model to show.</li>
              <li>We walk through the platform on that model.</li>
            </ol>
          </aside>
        </div>
      </section>
    </main>
  );
}