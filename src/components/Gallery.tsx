import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { useLang } from "../lib/lang";
import { IMG } from "../assets/images";

const ITEMS = [
  { src: IMG.clinicBlue, cls: "col-span-2 row-span-2" },
  { src: IMG.equipment, cls: "" },
  { src: IMG.tools, cls: "" },
  { src: IMG.exam, cls: "col-span-2" },
  { src: IMG.chairBW, cls: "" },
  { src: IMG.hygiene, cls: "md:col-span-2" },
  { src: IMG.greenChair, cls: "col-span-2 md:col-span-1" },
];

export function Gallery() {
  const { t } = useLang();
  const [idx, setIdx] = useState<number | null>(null);
  const total = ITEMS.length;

  const go = useCallback(
    (step: number) => setIdx((i) => (i === null ? i : (i + step + total) % total)),
    [total]
  );

  useEffect(() => {
    if (idx === null) return;
    const rtl = document.documentElement.dir === "rtl";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [idx, go]);

  return (
    <section id="gallery" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead tag={t.gallery.tag} title={t.gallery.title} sub={t.gallery.sub} />

        <div className="mt-14 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] sm:gap-4 md:grid-cols-4 md:auto-rows-[200px]">
          {ITEMS.map((it, i) => (
            <Reveal key={i} from="zoom" delay={(i % 4) * 90} className={`h-full ${it.cls}`}>
              <button
                type="button"
                onClick={() => setIdx(i)}
                className="group relative block h-full w-full overflow-hidden rounded-3xl bg-brand-100 text-start shadow-md shadow-brand-900/10 outline-none ring-brand-400 transition duration-500 hover:shadow-2xl hover:shadow-brand-500/25 focus-visible:ring-4"
                aria-label={t.gallery.captions[i]}
              >
                <img
                  src={it.src}
                  alt={t.gallery.captions[i]}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-[900ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-950/75 via-brand-950/10 to-transparent opacity-70 transition duration-500 group-hover:opacity-100" />
                <span className="absolute end-3 top-3 flex h-10 w-10 scale-50 items-center justify-center rounded-full bg-white/90 text-brand-700 opacity-0 shadow-lg transition duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <ZoomIn className="h-5 w-5" />
                </span>
                <span className="absolute inset-x-4 bottom-3 translate-y-1 text-sm font-semibold text-white transition duration-500 group-hover:translate-y-0 sm:text-base">
                  {t.gallery.captions[i]}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {idx !== null && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-brand-950/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setIdx(null)}
        >
          <button
            type="button"
            className="absolute end-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
            onClick={() => setIdx(null)}
            aria-label={t.gallery.close}
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            className="absolute start-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:start-6"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label={t.gallery.prev}
          >
            <ChevronLeft className="h-7 w-7 rtl:rotate-180" />
          </button>
          <button
            type="button"
            className="absolute end-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:end-6"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label={t.gallery.next}
          >
            <ChevronRight className="h-7 w-7 rtl:rotate-180" />
          </button>

          <figure
            key={idx}
            className="anim-slide-up max-h-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={ITEMS[idx].src}
              alt={t.gallery.captions[idx]}
              className="max-h-[78vh] w-auto rounded-3xl object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center text-sm font-medium text-white/90">
              {t.gallery.captions[idx]} · {idx + 1}/{total}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
