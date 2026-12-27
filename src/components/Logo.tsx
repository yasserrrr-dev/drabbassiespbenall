import { useId } from "react";
import { TOOTH_PATH } from "./Brand";
import { useLang } from "../lib/lang";

type MarkProps = {
  size?: number;
  animated?: boolean;
  className?: string;
};

/** Animated tooth logo: ring rotates, tooth outline is drawn, sparkles twinkle */
export function LogoMark({ size = 56, animated = true, className = "" }: MarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`${animated ? "" : "logo-static"} ${className}`}
      role="img"
      aria-label="Logo"
    >
      <defs>
        <linearGradient id={`bg${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6fdcd6" />
          <stop offset="0.55" stopColor="#16a6a6" />
          <stop offset="1" stopColor="#0d3a40" />
        </linearGradient>
        <linearGradient id={`th${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d3f7f4" />
        </linearGradient>
      </defs>

      <circle
        className="logo-ring"
        cx="32"
        cy="32"
        r="30.5"
        fill="none"
        stroke="#35c3bf"
        strokeWidth="1.3"
        strokeDasharray="3 5"
        strokeLinecap="round"
      />
      <circle className="logo-badge" cx="32" cy="32" r="25" fill={`url(#bg${uid})`} />

      <g transform="translate(9.6 8.6) scale(0.7)">
        <path d={TOOTH_PATH} fill={`url(#th${uid})`} className="logo-fill" />
        <path
          d={TOOTH_PATH}
          pathLength={1}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinejoin="round"
          className="logo-outline"
        />
        <path
          d="M18 17c-3.5 3-4 8-2 12"
          pathLength={1}
          fill="none"
          stroke="#6fdcd6"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="logo-hl"
        />
      </g>

      <path
        className="logo-sparkle"
        d="M52 4.5 L53.9 9.1 L58.5 11 L53.9 12.9 L52 17.5 L50.1 12.9 L45.5 11 L50.1 9.1 Z"
        fill="#fbbf24"
      />
      <path
        className="logo-sparkle logo-sparkle-2"
        d="M10 47.5 L11.2 50.8 L14.5 52 L11.2 53.2 L10 56.5 L8.8 53.2 L5.5 52 L8.8 50.8 Z"
        fill="#fbbf24"
      />
    </svg>
  );
}

type LogoProps = {
  size?: number;
  light?: boolean;
  showText?: boolean;
  animated?: boolean;
  className?: string;
};

export function Logo({
  size = 48,
  light = false,
  showText = true,
  animated = true,
  className = "",
}: LogoProps) {
  const { t } = useLang();
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="logo-wrap shrink-0">
        <LogoMark size={size} animated={animated} />
      </span>
      {showText && (
        <span className="flex flex-col leading-tight">
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.2em] rtl:tracking-normal rtl:text-xs sm:text-[11px] ${
              light ? "text-brand-200" : "text-brand-600"
            }`}
          >
            {t.brandTop}
          </span>
          <span
            className={`font-display text-sm font-bold sm:text-lg ${
              light ? "text-white" : "text-ink"
            }`}
          >
            {t.brandName}
          </span>
        </span>
      )}
    </span>
  );
}
