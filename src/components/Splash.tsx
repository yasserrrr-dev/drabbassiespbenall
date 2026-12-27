import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { useLang } from "../lib/lang";
import { SPLASH_KEY as KEY } from "../lib/intro";

/** Short animated intro showing the logo. Shown once per browser session. */
export function Splash() {
  const { t } = useLang();
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) !== "1";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    const id = window.setTimeout(() => setVisible(false), 3100);
    return () => window.clearTimeout(id);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="splash fixed inset-0 z-[200] flex flex-col items-center justify-center bg-linear-to-br from-white via-brand-50 to-brand-100"
      aria-hidden="true"
    >
      <div className="absolute -top-24 -start-24 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl" />
      <div className="absolute -bottom-24 -end-24 h-80 w-80 rounded-full bg-brand-300/40 blur-3xl" />

      <div className="relative">
        <div className="absolute inset-0 -m-6 rounded-full bg-brand-300/30 blur-2xl" />
        <LogoMark size={132} />
      </div>

      <div className="anim-slide-up mt-6 text-center" style={{ "--d": "900ms" } as React.CSSProperties}>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600 rtl:tracking-normal rtl:text-sm">
          {t.brandTop}
        </p>
        <p className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">{t.brandName}</p>
      </div>

      <div className="mt-8 h-1 w-44 overflow-hidden rounded-full bg-brand-100">
        <div className="splash-bar h-full w-full rounded-full bg-linear-to-r from-brand-300 to-brand-600" />
      </div>
    </div>
  );
}
