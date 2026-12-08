"use client";

import { useEffect, useState } from "react";

/** Cycles through words with a slide-up; screen readers get the first word only. */
export function RotatingWord({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="relative inline-block overflow-hidden pb-[0.1em] align-bottom">
      <span className="sr-only">{words[0]}</span>
      <span
        key={i}
        aria-hidden="true"
        className="animate-rise inline-block whitespace-nowrap bg-[linear-gradient(90deg,#013b70,#0077b2_55%,#2fa87a)] bg-clip-text text-transparent"
      >
        {words[i]}
      </span>
    </span>
  );
}
