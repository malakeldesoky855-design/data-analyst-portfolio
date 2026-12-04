import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import type { CertificateItem, Lang } from '../data/portfolioData';

export function BrandLogo() {
  return (
    <svg viewBox="0 0 44 44" fill="none" className="w-8 h-8 shrink-0" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="11"
        fill="rgba(227, 198, 168, 0.1)"
        stroke="url(#logoGradNav)"
        strokeWidth="1.6"
      />
      <path
        d="M11 30V15l7.5 9.5L26 15v15"
        stroke="url(#logoGradNav)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 30v-7m3.5 7V19"
        stroke="#b8895c"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="34.5" cy="14.5" r="2" fill="#b8895c" />
      <defs>
        <linearGradient id="logoGradNav" x1="8" y1="10" x2="36" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e3c6a8" />
          <stop offset="1" stopColor="#9c6d42" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BenhaUniversityLogo({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      role="img"
      aria-label="Benha University Emblem"
    >
      {/* Outer seal ring */}
      <circle cx="40" cy="40" r="37" fill="#133a63" stroke="#d4a84f" strokeWidth="2.4" />
      <circle cx="40" cy="40" r="32" stroke="#d4a84f" strokeOpacity="0.45" strokeWidth="1" />

      {/* Laurel / Nile side arcs */}
      <path
        d="M17 48c-2-10 1-20 9-27"
        stroke="#d4a84f"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="2 3.5"
      />
      <path
        d="M63 48c2-10-1-20-9-27"
        stroke="#d4a84f"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="2 3.5"
      />

      {/* Rising sun & rays */}
      <circle cx="40" cy="24" r="6" fill="#f2c85b" />
      <path
        d="M40 13v3M29 17l2 2M51 17l-2 2M25 25h3M52 25h3"
        stroke="#f2c85b"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Stylized Falcon / Wings */}
      <path
        d="M23 32c5 1 11 4 17 8 6-4 12-7 17-8-2 5-8 10-17 12-9-2-15-7-17-12Z"
        fill="#d4a84f"
      />

      {/* Open Book of Knowledge */}
      <path
        d="M22 47c6-2 12-1 18 3 6-4 12-5 18-3v13c-6-2-12-1-18 3-6-4-12-5-18-3V47Z"
        fill="#ffffff"
        stroke="#d4a84f"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M40 50v13" stroke="#133a63" strokeWidth="1.4" />
      <path d="M26 52h10M26 56h10M44 52h10M44 56h10" stroke="#133a63" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function PortraitEmblem() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#e3c6a8]/35 via-[#f4efe7] to-[#DFCBB3] dark:from-[#261f1a] dark:via-[#1a1512] dark:to-[#120e0c] select-none overflow-hidden">
      <svg
        viewBox="0 0 280 280"
        fill="none"
        className="w-full h-full"
        role="img"
        aria-label="Malak Ahmed Data Analyst Monogram"
      >
        <circle
          cx="140"
          cy="140"
          r="118"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeDasharray="4 6"
          className="text-[#9c6d42] dark:text-[#e3c6a8]"
        />
        <circle
          cx="140"
          cy="140"
          r="94"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          className="text-[#9c6d42] dark:text-[#e3c6a8]"
        />
        {/* Subtle analytical bar accent */}
        <g opacity="0.26" className="text-[#9c6d42] dark:text-[#e3c6a8]">
          <rect x="92" y="182" width="10" height="22" rx="3" fill="currentColor" />
          <rect x="112" y="168" width="10" height="36" rx="3" fill="currentColor" />
          <rect x="132" y="156" width="10" height="48" rx="3" fill="currentColor" />
          <rect x="152" y="164" width="10" height="40" rx="3" fill="currentColor" />
          <rect x="172" y="148" width="10" height="56" rx="3" fill="currentColor" />
        </g>
        {/* Editorial MA Monogram */}
        <path
          d="M78 148V92l34 42 34-42v56"
          stroke="url(#monogramGrad)"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M164 148l21-56 21 56m-34-16h26"
          stroke="url(#monogramGrad)"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="monogramGrad" x1="78" y1="88" x2="206" y2="160" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b8895c" />
            <stop offset="1" stopColor="#e3c6a8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

interface CertificatePlateProps {
  cert: CertificateItem;
  lang: Lang;
  large?: boolean;
}

export function CertificatePlate({ cert, lang, large = false }: CertificatePlateProps) {
  return (
    <div
      className={`w-full h-full rounded-md bg-white dark:bg-[#14110f] border border-stone-200 dark:border-[#e3c6a8]/20 flex flex-col justify-between text-start relative overflow-hidden ${
        large ? 'p-6 sm:p-10' : 'p-3.5 sm:p-4'
      }`}
    >
      {/* Top hairline accent */}
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: cert.accentColor }}
      />

      <div className="flex items-start justify-between gap-2 pt-1">
        <div className="space-y-0.5">
          <span
            className={`font-mono-tabular font-semibold tracking-wider uppercase text-[#9c6d42] dark:text-[#e3c6a8] block ${
              large ? 'text-xs' : 'text-[9px]'
            }`}
          >
            {cert.badgeCode}
          </span>
          <p
            className={`font-medium text-stone-500 dark:text-stone-400 ${
              large ? 'text-sm' : 'text-[10px]'
            }`}
          >
            {cert.issuer[lang]}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-lg flex items-center justify-center bg-[#f4efe7] dark:bg-[#1e1814] text-[#9c6d42] dark:text-[#e3c6a8] border border-stone-200/80 dark:border-stone-800 ${
            large ? 'w-11 h-11' : 'w-7 h-7'
          }`}
        >
          <Award className={large ? 'w-5 h-5' : 'w-3.5 h-3.5'} />
        </span>
      </div>

      <div className={large ? 'my-6 space-y-2' : 'my-2 space-y-1'}>
        <p
          className={`text-stone-500 dark:text-stone-400 ${
            large ? 'text-xs' : 'text-[9px]'
          }`}
        >
          {lang === 'en' ? 'Awarded to Malak Ahmed' : 'ممنوحة إلى ملك أحمد'}
        </p>
        <h4
          className={`font-display font-bold text-stone-900 dark:text-[#f8f3ec] leading-tight ${
            large ? 'text-2xl sm:text-3xl' : 'text-sm sm:text-base'
          }`}
        >
          {cert.title[lang]}
        </h4>
        {large && (
          <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed max-w-xl pt-2">
            {cert.description[lang]}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-200/80 dark:border-stone-800">
        <span
          className={`font-mono-tabular text-stone-500 dark:text-stone-400 ${
            large ? 'text-xs' : 'text-[10px]'
          }`}
        >
          {cert.date[lang]}
        </span>
        <span
          className={`inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400 ${
            large ? 'text-xs' : 'text-[10px]'
          }`}
        >
          <ShieldCheck className={large ? 'w-4 h-4' : 'w-3 h-3'} />
          <span>{lang === 'en' ? 'Verified' : 'موثّقة'}</span>
        </span>
      </div>
    </div>
  );
}

export type SkillIconId = 'powerbi' | 'dax' | 'powerquery' | 'python' | 'sql' | 'excel';

export function SkillToolIcon({ iconId, className = 'w-7 h-7' }: { iconId: SkillIconId; className?: string }) {
  switch (iconId) {
    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.88 3C10.94 3 11.25 5.14 11.25 5.14l.01 2.22h4.72v.67H9.38S6 7.64 6 12.6c0 4.95 2.95 4.78 2.95 4.78h1.76v-2.3s-.1-2.95 2.9-2.95h4.99s2.8-.04 2.8-2.7V5.64S21.82 3 15.88 3Zm-2.77 1.62a.89.89 0 1 1 0 1.78.89.89 0 0 1 0-1.78Z"
            fill="#3776AB"
          />
          <path
            d="M16.12 29c4.94 0 4.63-2.14 4.63-2.14l-.01-2.22h-4.72v-.67h6.6s3.38.39 3.38-4.57c0-4.95-2.95-4.78-2.95-4.78h-1.76v2.3s.1 2.95-2.9 2.95h-4.99s-2.8.04-2.8 2.7v3.79S10.18 29 16.12 29Zm2.77-1.62a.89.89 0 1 1 0-1.78.89.89 0 0 1 0 1.78Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'powerbi':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="16" width="5.5" height="12" rx="1.6" fill="#C87D0A" />
          <rect x="13.25" y="10" width="5.5" height="18" rx="1.6" fill="#E6AD10" />
          <rect x="21.5" y="4" width="5.5" height="24" rx="1.6" fill="#F2C811" />
        </svg>
      );
    case 'excel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="4" width="18" height="24" rx="2.5" fill="#185C37" />
          <path d="M10 10h18M10 16h18M10 22h18M19 4v24" stroke="#33C481" strokeOpacity="0.45" strokeWidth="1.2" />
          <rect x="3" y="8" width="16" height="16" rx="2.5" fill="#21A366" />
          <path d="M7.5 12l7 8m0-8l-7 8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="7.5" rx="9.5" ry="3.5" fill="#38BDF8" fillOpacity="0.25" stroke="#0284C7" strokeWidth="1.8" />
          <path
            d="M6.5 7.5v16.5c0 1.93 4.25 3.5 9.5 3.5s9.5-1.57 9.5-3.5V7.5"
            stroke="#0284C7"
            strokeWidth="1.8"
          />
          <path d="M6.5 13c0 1.93 4.25 3.5 9.5 3.5s9.5-1.57 9.5-3.5" stroke="#0284C7" strokeWidth="1.6" />
          <path d="M6.5 18.5c0 1.93 4.25 3.5 9.5 3.5s9.5-1.57 9.5-3.5" stroke="#0284C7" strokeWidth="1.6" />
        </svg>
      );
    case 'powerquery':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="4" fill="#9c6d42" />
          <circle cx="7" cy="8" r="2.8" fill="#e3c6a8" stroke="#9c6d42" strokeWidth="1.6" />
          <circle cx="25" cy="8" r="2.8" fill="#e3c6a8" stroke="#9c6d42" strokeWidth="1.6" />
          <circle cx="7" cy="24" r="2.8" fill="#e3c6a8" stroke="#9c6d42" strokeWidth="1.6" />
          <circle cx="25" cy="24" r="2.8" fill="#e3c6a8" stroke="#9c6d42" strokeWidth="1.6" />
          <path d="M9.2 9.8l4 3.5m9.6-3.5l-4 3.5m-9.6 8.9l4-3.5m9.6 3.5l-4-3.5" stroke="#9c6d42" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'dax':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#9c6d42" fillOpacity="0.14" stroke="#b8895c" strokeWidth="1.7" />
          <path
            d="M13 22V12.5a3 3 0 0 1 3-3h1.5M10.5 15.5h5M18.5 14l5 6m0-6l-5 6"
            stroke="#b8895c"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
