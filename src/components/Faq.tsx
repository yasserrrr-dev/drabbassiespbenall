import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { LogoMark } from "./Logo";
import { useLang } from "../lib/lang";

export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-brand-50/80 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:gap-16 lg:px-8">
        <div className="lg:col-span-2">
          <SectionHead tag={t.faq.tag} title={t.faq.title} sub={t.faq.sub} align="start" />
          <Reveal delay={150} className="hidden lg:block">
            <div className="relative mt-12 flex h-56 w-56 items-center justify-center">
              <div className="anim-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-brand-300" />
              <div className="absolute inset-6 rounded-full bg-white shadow-xl shadow-brand-500/10" />
              <div className="anim-float relative">
                <LogoMark size={120} />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="space-y-4 lg:col-span-3">
          {t.faq.items.map((it, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={it.q} delay={i * 80}>
                <div
                  className={`overflow-hidden rounded-2xl bg-white ring-1 transition duration-300 ${
                    isOpen
                      ? "shadow-xl shadow-brand-500/10 ring-brand-300"
                      : "shadow-sm ring-brand-100 hover:ring-brand-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-start sm:px-6"
                  >
                    <span className="text-base font-semibold text-ink sm:text-lg">{it.q}</span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                        isOpen ? "rotate-45 bg-brand-500 text-white" : "bg-brand-50 text-brand-600"
                      }`}
                    >
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink/70 sm:px-6 sm:text-base">
                        {it.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
