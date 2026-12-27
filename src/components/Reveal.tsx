import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "start" | "end" | "zoom";
};

/** Fades / slides content in when it scrolls into view */
export function Reveal({ children, className = "", delay = 0, from = "up" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-dir={from}
      style={{ "--d": `${delay}ms` } as CSSProperties}
      className={`reveal ${shown ? "in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

type HeadProps = {
  tag: string;
  title: string;
  sub?: string;
  light?: boolean;
  align?: "center" | "start";
};

export function SectionHead({ tag, title, sub, light = false, align = "center" }: HeadProps) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest rtl:tracking-normal rtl:text-sm ${
          light
            ? "bg-white/10 text-brand-200 ring-1 ring-white/20"
            : "bg-brand-100 text-brand-700"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-brand-300" : "bg-brand-500"}`} />
        {tag}
      </span>
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.6rem] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-brand-100/80" : "text-ink/65"}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}
