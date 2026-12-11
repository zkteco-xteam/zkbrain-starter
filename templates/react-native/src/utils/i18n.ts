import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type Lang = 'zh' | 'en';

export interface I18nContextValue {
  lang: Lang;
  isZh: boolean;
  toggleLang: () => void;
  t: (zh: string, en: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'zh',
  isZh: false,
  toggleLang: () => {},
  t: (zh: string) => zh,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  const t = useCallback(
    (zh: string, en: string) => (lang === 'zh' ? zh : en),
    [lang],
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      isZh: lang === 'zh',
      toggleLang,
      t,
    }),
    [lang, toggleLang, t],
  );

  return React.createElement(I18nContext.Provider, { value }, children);
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
