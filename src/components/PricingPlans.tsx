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
        <div role="group" aria-label="Billing period" className="mb-8 inline-flex gap-1 rounded-full border border-line bg-white p-1">
          {[["Monthly", false], ["Annual, 2 months free", true]].map(([label, val]) => (
            <button key={String(label)} type="button" aria-pressed={yearly === val} onClick={() => setYearly(val as boolean)}
              className={`min-h-10 rounded-full px-[18px] text-sm font-semibold transition-colors ${yearly === val ? "bg-ink text-white" : "text-mute hover:text-ink"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => {
          const v = yearly ? p.yearly : p.monthly;
          const price = v === null ? "Custom" : v === 0 ? "Free" : npr(v);
          const note = v === null || v === 0 ? p.note : yearly ? "per user per month, billed annually" : p.note;
          const dark = p.highlight;
          return (
            <div key={p.name}
              className={`flex flex-col rounded-[20px] border p-[26px] ${dark ? "border-night bg-night text-night-ink" : "border-line bg-white"}`}>
              {dark && <span className="mb-3 self-start rounded-full bg-cyan px-2.5 py-0.5 text-xs font-semibold text-[#04202a]">Most popular</span>}
              <h3 className="text-[21px] font-bold">{p.name}</h3>
              <p className={dark ? "text-night-mute" : "text-mute"}>{p.audience}</p>
              <p className="mt-2.5 whitespace-nowrap font-display text-[40px] font-extrabold tracking-[-0.03em]">{price}</p>
              <p className={`min-h-[42px] text-sm ${dark ? "text-night-mute" : "text-mute"}`}>
                {note}
                {yearly && v ? <><br />{npr(v * 12)} per year</> : null}
              </p>
              <ul className="my-5 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px]">
                    <Check size={17} className={`mt-0.5 shrink-0 ${dark ? "text-cyan" : "text-brand"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <ButtonLink href={p.cta.href} variant={dark ? "light" : "secondary"}>{p.cta.label}</ButtonLink>
            </div>
          );
        })}
      </div>
    </>
  );
}