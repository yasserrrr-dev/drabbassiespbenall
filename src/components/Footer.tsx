import { ArrowUp, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { FacebookIcon, WhatsAppIcon } from "./Brand";
import { useLang } from "../lib/lang";
import { CLINIC, mapLink, waLink } from "../data/content";

const LINKS = ["home", "about", "services", "gallery", "contact"] as const;

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative overflow-hidden bg-brand-950 pb-24 pt-16 text-white md:pb-8">
      <div className="absolute -top-32 start-1/4 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo light size={54} />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-brand-100/70">{t.footer.desc}</p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={CLINIC.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-fb"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={waLink(t.waDefault)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-wa"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={`tel:${CLINIC.phoneTel}`}
                aria-label={t.floating.call}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-brand-500"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold">{t.footer.links}</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-100/75">
              {LINKS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="inline-block transition hover:translate-x-1 hover:text-white rtl:hover:-translate-x-1">
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold">{t.footer.contact}</h4>
            <ul className="mt-4 space-y-3 text-sm text-brand-100/75">
              <li>
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 transition hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                  <span>{t.contact.addrSub}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${CLINIC.phoneTel}`} className="inline-flex items-center gap-2 transition hover:text-white">
                  <Phone className="h-4 w-4 text-brand-300" />
                  <span dir="ltr">{CLINIC.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={waLink(t.waDefault)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-brand-300" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={CLINIC.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <FacebookIcon className="h-4 w-4 text-brand-300" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-brand-100/60 sm:flex-row">
          <p className="text-center">
            © {new Date().getFullYear()} {CLINIC.fullName}. {t.footer.rights}
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-medium text-white transition hover:bg-brand-500"
          >
            <ArrowUp className="h-4 w-4" />
            {t.footer.top}
          </a>
        </div>
      </div>
    </footer>
  );
}
