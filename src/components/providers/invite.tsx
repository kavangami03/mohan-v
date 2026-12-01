"use client";

import { createContext, use, useCallback, useMemo, useState, type ReactNode } from "react";
import type { Bi } from "@/content/wedding";
import type { Lang } from "@/lib/format";

type InviteState = {
  lang: Lang;
  opened: boolean;
  setLang: (l: Lang) => void;
  markOpened: () => void;
  t: (b: Bi) => string;
};

const InviteContext = createContext<InviteState | null>(null);

/** Language + "have the palace doors opened?" for the whole page */
export function InviteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [opened, setOpened] = useState(false);

  const setLang = useCallback((l: Lang) => {
    document.documentElement.lang = l;
    setLangState(l);
  }, []);
  const markOpened = useCallback(() => setOpened(true), []);

  const value = useMemo<InviteState>(
    () => ({ lang, opened, setLang, markOpened, t: (b) => b[lang] }),
    [lang, opened, setLang, markOpened],
  );
  return <InviteContext value={value}>{children}</InviteContext>;
}

export function useInvite() {
  const ctx = use(InviteContext);
  if (!ctx) throw new Error("useInvite must be used inside <InviteProvider>");
  return ctx;
}
