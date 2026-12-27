import { CalendarCheck, HeartHandshake, Stethoscope } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { useLang } from "../lib/lang";
import { IMG } from "../assets/images";

const ICONS = [CalendarCheck, Stethoscope, HeartHandshake];

export function Steps() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-brand-900 py-20 text-white lg:py-28">
      <img
        src={IMG.treating}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-20"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-linear-to-br from-brand-950/95 via-brand-900/90 to-brand-700/70" />
      <div className="anim-float absolute -start-20 top-10 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
      <div className="anim-float absolute -end-20 bottom-0 h-80 w-80 rounded-full bg-brand-300/15 blur-3xl" style={{ animationDelay: "-3s" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead light tag={t.steps.tag} title={t.steps.title} />

        <div className="relative mt-12 grid gap-x-8 gap-y-14 pt-10 md:grid-cols-3">
          <div className="absolute inset-x-[17%] top-10 hidden border-t-2 border-dashed border-brand-400/40 md:block" />
          {t.steps.items.map((s, i) => {
            const Icon = ICONS[i] ?? CalendarCheck;
            return (
              <Reveal key={s.t} delay={i * 150} className="h-full">
                <div className="group relative h-full rounded-3xl bg-white/5 px-7 pb-8 pt-16 text-center ring-1 ring-white/10 backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:bg-white/10 hover:ring-brand-300/40">
                  <div className="absolute -top-10 start-1/2 -translate-x-1/2 rtl:translate-x-1/2">
                    <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-brand-300 to-brand-600 text-white shadow-xl shadow-brand-500/30 ring-8 ring-brand-900 transition duration-500 group-hover:rotate-12 group-hover:scale-110">
                      <Icon className="h-9 w-9" />
                      <span className="absolute -end-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-brand-950 ring-4 ring-brand-900">
                        {i + 1}
                      </span>
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-100/80">{s.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
