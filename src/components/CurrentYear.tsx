"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function CurrentYear() {
  // null during server prerender, the real year in the browser
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => null);
  return <>{year ?? ""}</>;
}