import { Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { FacebookIcon, SparkleIcon, ToothIcon, WhatsAppIcon } from "./Brand";
import { useLang } from "../lib/lang";
import { CLINIC, waLink } from "../data/content";

export function CtaBanner() {
  const { t } = useLang();
  return (
    <section className="px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
      <Reveal from="zoom">
        <div className="bg-animated relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand-600 via-brand-500 to-brand-800 px-6 py-12 text-center text-white shadow-2xl shadow-brand-700/30 sm:px-14 sm:py-16">
          <ToothIcon className="anim-float-rot absolute -start-8 -top-8 h-40 w-40 text-white/10" />
          <ToothIcon className="anim-float-rot absolute -bottom-10 -end-6 h-48 w-48 text-white/10" />
          <SparkleIcon className="anim-float absolute end-[12%] top-8 h-5 w-5 text-amber-300" />
          <SparkleIcon className="anim-float absolute bottom-10 start-[14%] h-4 w-4 text-amber-200" />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl rtl:leading-snug">
              {t.cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg">{t.cta.sub}</p>

            <a
              href={`tel:${CLINIC.phoneTel}`}
              className="group mt-8 inline-flex items-center gap-4 rounded-full bg-white px-6 py-3.5 text-brand-800 shadow-xl transition hover:scale-105"
            >
              <span className="pulse-ring relative flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-brand-400 to-brand-700 text-white">
                <Phone className="anim-wiggle h-6 w-6" />
              </span>
              <span className="text-2xl font-bold tracking-wide sm:text-4xl" dir="ltr">
                {CLINIC.phoneDisplay}
              </span>
            </a>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={waLink(t.waDefault)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-wa px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-95"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t.hero.ctaWa}
              </a>
              <a
                href={CLINIC.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-fb px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <FacebookIcon className="h-5 w-5" />
                Facebook
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
