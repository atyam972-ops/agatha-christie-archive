'use client';

import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import type { Lang } from '@/lib/types';

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
};

const LangContext = createContext<LangContextValue | null>(null);

const LANG: Lang = 'en';
const noop = () => {};

export function LangProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    document.documentElement.dataset.lang = 'en';
    try {
      window.localStorage.removeItem('ca_lang');
    } catch {
      /* storage unavailable */
    }
  }, []);

  const value = useMemo(() => ({ lang: LANG, setLang: noop, toggleLang: noop }), []);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
