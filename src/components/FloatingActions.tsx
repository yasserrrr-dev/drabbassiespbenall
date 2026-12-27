import { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { FacebookIcon, WhatsAppIcon } from "./Brand";
import { useLang } from "../lib/lang";
import { CLINIC, waLink } from "../data/content";

export function FloatingActions() {
  const { t } = useLang();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wa = waLink(t.waDefault);

  return (
    <>
      {/* Desktop / tablet: floating stack */}
      <div className="fixed bottom-6 end-6 z-40 hidden flex-col items-center gap-3 md:flex">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={t.floating.top}
          className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-700 shadow-lg ring-1 ring-brand-100 transition duration-300 hover:bg-brand-50 ${
            showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
          }`}
        >
          <ArrowUp className="h-5 w-5" />
        </button>

        <a
          href={CLINIC.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floating.fb}
          title={t.floating.fb}
          className="flex h-13 w-13 items-center justify-center rounded-full bg-fb text-white shadow-xl shadow-fb/30 transition hover:-translate-y-1 hover:scale-110"
        >
          <FacebookIcon className="h-6 w-6" />
        </a>

        <a
          href={`tel:${CLINIC.phoneTel}`}
          aria-label={t.floating.call}
          title={CLINIC.phoneDisplay}
          className="pulse-ring relative flex h-13 w-13 items-center justify-center rounded-full bg-brand-600 text-white shadow-xl shadow-brand-600/30 transition hover:-translate-y-1 hover:scale-110"
        >
          <Phone className="anim-wiggle h-6 w-6" />
        </a>

        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floating.wa}
          title={t.floating.wa}
          className="pulse-ring relative flex h-15 w-15 items-center justify-center rounded-full bg-wa text-white shadow-xl shadow-wa/40 transition hover:-translate-y-1 hover:scale-110"
        >
          <WhatsAppIcon className="h-8 w-8" />
        </a>
      </div>

      {/* Mobile: sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-100 bg-white/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-10px_30px_-12px_rgba(13,58,64,0.25)] backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={`tel:${CLINIC.phoneTel}`}
            className="flex flex-col items-center gap-1 rounded-2xl bg-brand-600 py-2 text-xs font-semibold text-white active:scale-95"
          >
            <Phone className="anim-wiggle h-5 w-5" />
            {t.floating.call}
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 rounded-2xl bg-wa py-2 text-xs font-semibold text-white active:scale-95"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t.floating.wa}
          </a>
          <a
            href={CLINIC.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 rounded-2xl bg-fb py-2 text-xs font-semibold text-white active:scale-95"
          >
            <FacebookIcon className="h-5 w-5" />
            {t.floating.fb}
          </a>
        </div>
      </div>
    </>
  );
}
