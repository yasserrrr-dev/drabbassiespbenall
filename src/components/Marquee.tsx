import { SparkleIcon } from "./Brand";
import { useLang } from "../lib/lang";

export function Marquee() {
  const { t } = useLang();
  return (
    <div
      dir="ltr"
      className="overflow-hidden bg-linear-to-r from-brand-700 via-brand-500 to-brand-700 py-3.5 text-white"
      aria-hidden="true"
    >
      <div className="flex w-max" style={{ animation: "marquee 36s linear infinite" }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {t.marquee.map((w, i) => (
              <span key={i} className="mx-7 inline-flex items-center gap-7 whitespace-nowrap text-sm font-medium tracking-wide">
                {w}
                <SparkleIcon className="h-3 w-3 text-amber-300" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
