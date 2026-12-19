"use client";

import { useState } from "react";
import { site } from "@/config/site";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = email.trim();
    if (!v) return setError("Enter your email address.");
    if (!isEmail(v)) return setError("Enter a valid email address, like name@company.com.");
    setError("");
    // TODO: replace with a POST to the newsletter API when the backend exists
    setDone(true);
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-5">
      <label htmlFor="newsletter" className="text-[15px] font-medium text-white">
        Newsletter
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="newsletter"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
            setDone(false);
          }}
          placeholder="name@company.com"
          aria-invalid={!!error}
          className="w-full min-w-0 rounded-xl border border-[#23344a] bg-night-2 px-3.5 py-2.5 text-base text-white placeholder:text-[#62748a]"
        />
        <button type="submit" className="shrink-0 rounded-full bg-white px-4 text-sm font-semibold text-ink hover:bg-[#dfe6ee]">
          Subscribe
        </button>
      </div>
      {error && <p className="mt-2 text-[13px] text-[#ff9b91]">{error}</p>}
      {done && (
        <p role="status" className="mt-2 text-[13px] text-[#4ade80]">
          Thanks. To confirm, send a short note to {site.email} and we&apos;ll add you to the list.
        </p>
      )}
    </form>
  );
}