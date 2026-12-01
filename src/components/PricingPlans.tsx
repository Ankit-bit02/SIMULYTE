"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { ButtonLink } from "./ButtonLink";
import { plans } from "@/content/pricing";

const npr = (v: number) => "NPR " + v.toLocaleString("en-IN");

export function PricingPlans() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <div className="flex justify-center">
        <div role="group" aria-label="Billing period" className="mb-10 inline-flex gap-1 rounded-lg border border-rule bg-subtle p-1">
          {([["Monthly", false], ["Annual · 2 months free", true]] as const).map(([label, val]) => (
            <button
              key={label}
              type="button"
              aria-pressed={yearly === val}
              onClick={() => setYearly(val)}
              className={`min-h-9 rounded-md px-4 text-sm transition-colors ${
                yearly === val ? "bg-white font-medium text-fg shadow-[0_1px_2px_rgba(16,24,40,.08)]" : "text-soft hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => {
          const v = yearly ? p.yearly : p.monthly;
          const price = v === null ? "Custom" : v === 0 ? "Free" : npr(v);
          const note = v === null || v === 0 ? p.note : yearly ? "per user per month, billed annually" : p.note;
          const hl = p.highlight;
          return (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-[14px] border bg-white p-6 ${
                hl ? "border-fg shadow-[0_12px_32px_-12px_rgba(16,24,40,.18)]" : "border-rule"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {hl && <span className="rounded-full bg-tint px-2.5 py-0.5 text-xs font-medium text-accent">Most popular</span>}
              </div>
              <p className="mt-1 text-sm text-soft">{p.audience}</p>

              <p className="mt-6 whitespace-nowrap text-[32px] font-semibold leading-none tracking-[-0.03em]">{price}</p>
              <p className="mt-2 min-h-[40px] text-[13px] text-soft">
                {note}
                {yearly && v ? <><br />{npr(v * 12)} per year</> : null}
              </p>

              <ul className="my-6 flex-1 space-y-2.5 border-t border-rule-2 pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px]">
                    <Check size={16} className="mt-1 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>

              <ButtonLink href={p.cta.href} variant={hl ? "primary" : "secondary"} className="w-full">
                {p.cta.label}
              </ButtonLink>
            </div>
          );
        })}
      </div>
    </>
  );
}