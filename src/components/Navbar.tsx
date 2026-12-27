import { useEffect, useState } from "react";
import { Languages, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { useLang } from "../lib/lang";
import { CLINIC } from "../data/content";

const SECTIONS = ["home", "about", "services", "gallery", "contact"] as const;

export function Navbar() {
  const { t, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const y = window.scrollY + 140;
      let current: string = "home";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-white/90 shadow-[0_8px_30px_-12px_rgba(13,58,64,0.25)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[76px] lg:px-8">
        <a href="#home" onClick={() => setOpen(false)} aria-label={CLINIC.fullName}>
          <Logo size={scrolled ? 44 : 48} />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === id ? "text-brand-700" : "text-ink/70 hover:text-brand-600"
              }`}
            >
              {t.nav[id]}
              <span
                className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-center rounded-full bg-brand-500 transition-transform duration-300 ${
                  active === id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3.5 text-sm font-semibold text-brand-700 transition hover:border-brand-400 hover:bg-brand-50"
            aria-label="Langue / اللغة"
          >
            <Languages className="h-4 w-4" />
            {t.langSwitch}
          </button>

          <a
            href={`tel:${CLINIC.phoneTel}`}
            className="shine relative hidden h-10 items-center gap-2 rounded-full bg-linear-to-r from-brand-500 to-brand-700 px-5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:shadow-brand-500/50 sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            <span dir="ltr">{CLINIC.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition hover:bg-brand-100 lg:hidden"
            aria-label={t.nav.menu}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-5 pt-1 sm:px-6">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`rounded-2xl px-4 py-3 text-base font-medium transition ${
                active === id ? "bg-brand-50 text-brand-700" : "text-ink/75 hover:bg-brand-50"
              }`}
            >
              {t.nav[id]}
            </a>
          ))}
          <a
            href={`tel:${CLINIC.phoneTel}`}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-brand-500 to-brand-700 px-4 py-3.5 font-semibold text-white shadow-lg shadow-brand-500/30"
          >
            <Phone className="h-5 w-5" />
            <span dir="ltr">{CLINIC.phoneDisplay}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
