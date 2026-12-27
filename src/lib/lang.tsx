import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dict, type Dict, type Lang } from "../data/content";

type Ctx = {
  lang: Lang;
  t: Dict;
  toggle: () => void;
};

const LangContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "abbassi-lang";

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "fr" || saved === "ar") return saved;
  } catch {
    /* ignore */
  }
  return "fr";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = dict[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = t.htmlLang;
    root.dir = t.dir;
    document.title = t.pageTitle;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, t]);

  const toggle = useCallback(
    () => setLang((l) => (l === "fr" ? "ar" : "fr")),
    []
  );

  const value = useMemo(() => ({ lang, t, toggle }), [lang, t, toggle]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
