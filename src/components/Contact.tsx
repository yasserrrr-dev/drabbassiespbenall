import { useState, type FormEvent } from "react";
import { Clock, MapPin, Navigation, Phone, Send } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { FacebookIcon, WhatsAppIcon } from "./Brand";
import { useLang } from "../lib/lang";
import { CLINIC, mapEmbed, mapLink, waLink } from "../data/content";

export function Contact() {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      t.contact.waHello,
      "",
      `${t.contact.waName}: ${name.trim()}`,
      phone.trim() ? `${t.contact.waPhone}: ${phone.trim()}` : "",
      message.trim() ? `${t.contact.waMsg}: ${message.trim()}` : "",
    ].filter((l, i) => i < 2 || l);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  const cards = [
    {
      key: "phone",
      href: `tel:${CLINIC.phoneTel}`,
      icon: <Phone className="h-6 w-6" />,
      color: "from-brand-400 to-brand-700",
      title: t.contact.phone,
      sub: CLINIC.phoneDisplay,
      ltr: true,
      external: false,
    },
    {
      key: "wa",
      href: waLink(t.waDefault),
      icon: <WhatsAppIcon className="h-6 w-6" />,
      color: "from-[#4be88a] to-[#128c4a]",
      title: t.contact.wa,
      sub: t.contact.waSub,
      ltr: false,
      external: true,
    },
    {
      key: "fb",
      href: CLINIC.facebook,
      icon: <FacebookIcon className="h-6 w-6" />,
      color: "from-[#4c9aff] to-[#0d52b8]",
      title: t.contact.fb,
      sub: t.contact.fbSub,
      ltr: false,
      external: true,
    },
    {
      key: "hours",
      href: `tel:${CLINIC.phoneTel}`,
      icon: <Clock className="h-6 w-6" />,
      color: "from-amber-300 to-amber-600",
      title: t.contact.hours,
      sub: t.contact.hoursSub,
      ltr: false,
      external: false,
    },
  ];

  const inputCls =
    "w-full rounded-2xl border border-brand-100 bg-brand-50/50 px-4 py-3.5 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100";

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead tag={t.contact.tag} title={t.contact.title} sub={t.contact.sub} />

        {/* Contact cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.key} delay={i * 90} className="h-full">
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-center gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-brand-100 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-500/15 hover:ring-brand-300"
              >
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${c.color} text-white shadow-lg transition duration-500 group-hover:rotate-6 group-hover:scale-110`}
                >
                  {c.icon}
                </span>
                <span className="min-w-0 leading-snug">
                  <span className="block text-sm font-medium text-ink/55">{c.title}</span>
                  <span
                    className={`block font-bold text-ink ${c.ltr ? "text-lg tracking-wide" : "text-[15px]"}`}
                    dir={c.ltr ? "ltr" : undefined}
                  >
                    {c.sub}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Map + form */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal from="start" className="h-full">
            <div className="flex h-full min-h-[420px] flex-col overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-brand-900/10 ring-1 ring-brand-100">
              <div className="flex items-center gap-3 border-b border-brand-100 px-5 py-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold text-ink">{t.contact.addr}</span>
                  <span className="block text-xs text-ink/60">{t.contact.addrSub}</span>
                </span>
              </div>
              <div className="relative flex-1 bg-brand-50">
                <iframe
                  title={t.contact.mapTitle}
                  src={mapEmbed}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="shine m-4 inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-brand-500 to-brand-700 px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5"
              >
                <Navigation className="h-5 w-5" />
                {t.contact.mapBtn}
              </a>
            </div>
          </Reveal>

          <Reveal from="end" className="h-full">
            <form
              onSubmit={onSubmit}
              className="relative flex h-full flex-col gap-4 overflow-hidden rounded-[2rem] bg-white p-6 shadow-xl shadow-brand-900/10 ring-1 ring-brand-100 sm:p-8"
            >
              <div className="pointer-events-none absolute -end-16 -top-16 h-44 w-44 rounded-full bg-brand-100/80" />
              <h3 className="relative font-display text-2xl font-bold text-ink">{t.contact.formTitle}</h3>

              <label className="relative block">
                <span className="mb-1.5 block text-sm font-medium text-ink/70">{t.contact.name}</span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputCls}
                  autoComplete="name"
                />
              </label>
              <label className="relative block">
                <span className="mb-1.5 block text-sm font-medium text-ink/70">{t.contact.phoneField}</span>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputCls}
                  autoComplete="tel"
                  dir="ltr"
                />
              </label>
              <label className="relative block flex-1">
                <span className="mb-1.5 block text-sm font-medium text-ink/70">{t.contact.message}</span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`${inputCls} h-[calc(100%-1.9rem)] min-h-28 resize-none`}
                />
              </label>

              <button
                type="submit"
                className="shine relative inline-flex items-center justify-center gap-2.5 rounded-full bg-wa px-6 py-4 text-base font-semibold text-white shadow-lg shadow-wa/30 transition hover:-translate-y-0.5 hover:brightness-95"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t.contact.send}
                <Send className="h-4 w-4 rtl:-scale-x-100" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
