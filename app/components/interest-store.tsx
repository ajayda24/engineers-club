"use client";

import { createContext, useContext, useMemo, useState } from "react";

type InterestValue = {
  picked: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
};

const InterestContext = createContext<InterestValue | null>(null);

/** Tracks which activities the visitor has starred, shared between the list and the nav badge. */
export function InterestProvider({ children }: { children: React.ReactNode }) {
  const [picked, setPicked] = useState<string[]>([]);

  const value = useMemo<InterestValue>(
    () => ({
      picked,
      toggle: (id) =>
        setPicked((prev) =>
          prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
        ),
      has: (id) => picked.includes(id),
    }),
    [picked],
  );

  return (
    <InterestContext.Provider value={value}>{children}</InterestContext.Provider>
  );
}

export function useInterest() {
  const ctx = useContext(InterestContext);
  if (!ctx) throw new Error("useInterest must be used inside InterestProvider");
  return ctx;
}
