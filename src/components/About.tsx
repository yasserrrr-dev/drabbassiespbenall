import { ArrowRight, Check } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { ToothIcon } from "./Brand";
import { useLang } from "../lib/lang";
import { waLink } from "../data/content";
import { IMG } from "../assets/images";

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="relative overflow-hidden py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Images */}
        <Reveal from="start">
          <div className="relative mx-auto max-w-lg pb-14 pe-8 sm:pe-12 lg:mx-0">
            <div className="dots-pattern absolute -start-5 -top-6 h-32 w-32 opacity-70" />
            <div className="anim-spin-slow absolute -end-4 -top-8 hidden h-28 w-28 rounded-full border-2 border-dashed border-brand-300 sm:block" />

            <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-brand-900/20">
              <img
                src={IMG.chairBlue}
                alt={t.about.title}
                className="aspect-[4/4.6] w-full object-cover transition duration-1000 hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="absolute bottom-0 end-0 w-[48%] overflow-hidden rounded-3xl border-[7px] border-white shadow-xl shadow-brand-900/20">
              <img
                src={IMG.room}
                alt=""
                className="aspect-square w-full object-cover transition duration-1000 hover:scale-110"
                loading="lazy"
              />
            </div>

            <div className="anim-float absolute -start-2 bottom-24 flex items-center gap-3 rounded-2xl bg-white p-3.5 pe-5 shadow-xl shadow-brand-900/15 ring-1 ring-brand-100 sm:-start-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-brand-400 to-brand-700 text-white">
                <ToothIcon className="h-7 w-7" />
              </span>
              <span className="text-sm font-bold leading-snug text-ink">
                {t.about.badge}
                <br />
                <span className="text-brand-600">{t.about.badge2}</span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div>
          <SectionHead tag={t.about.tag} title={t.about.title} align="start" />
          <Reveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-ink/70 sm:text-lg">{t.about.p1}</p>
            <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">{t.about.p2}</p>
          </Reveal>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {t.about.points.map((p, i) => (
              <li key={p}>
                <Reveal delay={150 + i * 90}>
                  <div className="flex h-full items-center gap-3 rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-100 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-brand-500/10">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <span className="text-sm font-medium text-ink/85">{p}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={400}>
            <a
              href={waLink(t.waDefault)}
              target="_blank"
              rel="noopener noreferrer"
              className="shine group mt-9 inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 font-semibold text-white shadow-xl shadow-ink/20 transition hover:-translate-y-0.5 hover:bg-brand-800"
            >
              {t.about.cta}
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
