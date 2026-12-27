import {
  ArrowRight,
  Baby,
  Crown,
  Droplets,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
} from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { ToothIcon } from "./Brand";
import { useLang } from "../lib/lang";
import { waLink } from "../data/content";

const ICONS = [Stethoscope, ShieldCheck, Droplets, Sparkles, Crown, Smile, Syringe, Baby];

export function Services() {
  const { t } = useLang();
  return (
    <section id="services" className="relative overflow-hidden bg-brand-50/80 py-20 lg:py-28">
      <ToothIcon className="anim-float-rot pointer-events-none absolute -end-10 top-10 h-56 w-56 text-brand-100" />
      <ToothIcon className="anim-float-rot pointer-events-none absolute -start-16 bottom-10 h-72 w-72 text-brand-100/80" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead tag={t.services.tag} title={t.services.title} sub={t.services.sub} />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((it, i) => {
            const Icon = ICONS[i] ?? Stethoscope;
            return (
              <Reveal key={it.t} delay={(i % 4) * 100} className="h-full">
                <a
                  href={waLink(`${t.contact.waHello} (${it.t})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block h-full overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-500/20 hover:ring-brand-300"
                >
                  <span className="absolute end-5 top-3 font-display text-5xl font-bold text-brand-100/80 transition group-hover:text-brand-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-linear-to-br group-hover:from-brand-400 group-hover:to-brand-700 group-hover:text-white group-hover:ring-transparent">
                    <Icon className="h-7 w-7" />
                  </span>

                  <h3 className="mt-5 text-lg font-bold text-ink">{it.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{it.d}</p>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition group-hover:gap-3">
                    {t.services.more}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </span>

                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-brand-300 to-brand-600 transition duration-500 group-hover:scale-x-100 rtl:origin-right" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
