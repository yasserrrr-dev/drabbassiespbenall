import type { CSSProperties } from "react";
import { CalendarCheck, Check, ChevronDown, Phone, ShieldCheck } from "lucide-react";
import { LogoMark } from "./Logo";
import { FacebookIcon, SparkleIcon, ToothIcon, WhatsAppIcon } from "./Brand";
import { useLang } from "../lib/lang";
import { CLINIC, waLink } from "../data/content";
import { IMG } from "../assets/images";
import { introDelay } from "../lib/intro";

const BUBBLES = [
  { left: "6%", size: 16, dur: 15, delay: 0 },
  { left: "18%", size: 28, dur: 19, delay: 4 },
  { left: "32%", size: 12, dur: 13, delay: 8 },
  { left: "47%", size: 22, dur: 17, delay: 2 },
  { left: "63%", size: 14, dur: 14, delay: 6 },
  { left: "78%", size: 30, dur: 21, delay: 1 },
  { left: "90%", size: 18, dur: 16, delay: 9 },
];

const TEETH = [
  { cls: "top-28 start-[6%] h-9 w-9 text-brand-300/60", d: "0s" },
  { cls: "top-[46%] start-[2%] h-6 w-6 text-brand-400/40", d: "-3s" },
  { cls: "bottom-24 start-[40%] h-7 w-7 text-brand-300/50", d: "-5s" },
  { cls: "top-36 end-[8%] h-8 w-8 text-brand-300/60", d: "-2s" },
  { cls: "bottom-20 end-[4%] h-10 w-10 text-brand-400/30", d: "-6s" },
];

const d = (ms: number) => ({ "--d": `${introDelay + ms}ms` }) as CSSProperties;

export function Hero() {
  const { t } = useLang();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-linear-to-b from-brand-50 via-white to-white pb-16 pt-28 lg:pb-24 lg:pt-36"
    >
      {/* Decorations */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -end-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-200/50 blur-3xl" />
        <div className="absolute -start-48 top-1/2 h-[26rem] w-[26rem] rounded-full bg-brand-100 blur-3xl" />
        <div className="dots-pattern absolute start-6 top-24 h-28 w-28 opacity-50" />
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="bubble"
            style={
              {
                left: b.left,
                width: b.size,
                height: b.size,
                "--dur": `${b.dur}s`,
                "--delay": `${b.delay}s`,
              } as CSSProperties
            }
          />
        ))}
        {TEETH.map((tt, i) => (
          <ToothIcon
            key={i}
            className={`anim-float-rot absolute ${tt.cls}`}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        {/* Text */}
        <div className="text-center lg:text-start">
          <div
            className="anim-slide-up inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-700 shadow-md shadow-brand-500/10 ring-1 ring-brand-100 sm:text-sm"
            style={d(0)}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-500" />
            </span>
            {t.hero.badge}
          </div>

          <h1
            className="anim-slide-up mt-6 font-display text-[2.5rem] font-bold leading-[1.12] sm:text-5xl lg:text-6xl rtl:leading-[1.35]"
            style={d(150)}
          >
            <span className="block text-ink">{t.hero.title1}</span>
            <span className="text-gradient block pb-2">{t.hero.title2}</span>
          </h1>

          <p
            className="anim-slide-up mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg lg:mx-0"
            style={d(300)}
          >
            {t.hero.sub}
          </p>

          <div
            className="anim-slide-up mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
            style={d(450)}
          >
            <a
              href={`tel:${CLINIC.phoneTel}`}
              className="shine inline-flex items-center justify-center gap-2.5 rounded-full bg-linear-to-r from-brand-500 to-brand-700 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-brand-500/30 transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-brand-500/40"
            >
              <Phone className="anim-wiggle h-5 w-5" />
              {t.hero.ctaCall}
            </a>
            <a
              href={waLink(t.waDefault)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-wa px-7 py-4 text-base font-semibold text-white shadow-xl shadow-wa/30 transition hover:-translate-y-0.5 hover:brightness-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t.hero.ctaWa}
            </a>
            <a
              href={CLINIC.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hidden h-[54px] w-[54px] items-center justify-center rounded-full bg-white text-fb shadow-lg ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:bg-fb hover:text-white sm:inline-flex"
            >
              <FacebookIcon className="h-6 w-6" />
            </a>
          </div>

          <ul
            className="anim-slide-up mt-8 flex flex-wrap justify-center gap-2.5 lg:justify-start"
            style={d(600)}
          >
            {t.hero.chips.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-medium text-ink/75 ring-1 ring-brand-100 backdrop-blur sm:text-sm"
              >
                <Check className="h-3.5 w-3.5 text-brand-500" strokeWidth={3} />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="anim-slide-up relative mx-auto w-full max-w-[420px] lg:max-w-[460px]" style={d(300)}>
          <div className="anim-spin-slow absolute -inset-6 rounded-full border-2 border-dashed border-brand-300/70" />
          <div className="anim-spin-slower absolute -inset-12 hidden rounded-full border border-brand-200/60 sm:block" />

          <div className="relative aspect-[4/4.7]">
            <div className="absolute inset-3 rotate-6 rounded-t-[12rem] rounded-b-[2.5rem] bg-linear-to-br from-brand-300 via-brand-500 to-brand-800 opacity-90" />
            <div className="group absolute inset-0 overflow-hidden rounded-t-[12rem] rounded-b-[2.5rem] bg-brand-100 shadow-2xl shadow-brand-900/25 ring-8 ring-white">
              <img
                src={IMG.hero}
                alt={t.hero.title1 + " " + t.hero.title2}
                className="h-full w-full scale-105 object-cover transition duration-[1500ms] group-hover:scale-110"
                loading="eager"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-900/30 via-transparent to-transparent" />
            </div>

            {/* Floating logo */}
            <div className="anim-float absolute -top-3 end-2 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-xl shadow-brand-900/15 sm:-top-4 sm:end-0 sm:h-24 sm:w-24">
              <LogoMark size={72} />
            </div>

            {/* Floating card: hygiene */}
            <div
              className="anim-float absolute -start-3 top-[38%] flex items-center gap-3 rounded-2xl bg-white/95 p-3 pe-5 shadow-xl shadow-brand-900/15 ring-1 ring-brand-100 backdrop-blur sm:-start-10"
              style={{ animationDelay: "-2s" }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-brand-400 to-brand-700 text-white">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold text-ink">{t.hero.float1}</span>
                <span className="block text-xs text-ink/60">{t.hero.float1b}</span>
              </span>
            </div>

            {/* Floating card: call */}
            <a
              href={`tel:${CLINIC.phoneTel}`}
              className="anim-float absolute -end-2 bottom-8 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pe-5 shadow-xl shadow-brand-900/15 ring-1 ring-brand-100 backdrop-blur transition hover:ring-brand-400 sm:-end-8"
              style={{ animationDelay: "-4s" }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-amber-300 to-amber-500 text-white">
                <CalendarCheck className="h-6 w-6" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-ink/60">{t.hero.float2}</span>
                <span className="block text-sm font-bold text-ink" dir="ltr">
                  {CLINIC.phoneDisplay}
                </span>
              </span>
            </a>

            <SparkleIcon className="anim-float absolute -start-2 top-6 h-6 w-6 text-amber-400" />
            <SparkleIcon className="anim-float absolute bottom-24 -end-6 hidden h-4 w-4 text-brand-400 sm:block" />
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label={t.hero.scroll}
        className="absolute bottom-4 start-1/2 hidden -translate-x-1/2 text-brand-500/70 transition hover:text-brand-600 lg:block rtl:translate-x-1/2"
      >
        <ChevronDown className="h-7 w-7 animate-bounce" />
      </a>
    </section>
  );
}
