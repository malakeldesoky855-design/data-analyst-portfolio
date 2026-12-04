import React, { useEffect, useState } from 'react';
import { Compass, ExternalLink, Printer, X } from 'lucide-react';
import type { CertificateItem, Lang, ProjectItem } from '../data/portfolioData';
import { CERTIFICATES, PROFILE, SECTIONS } from '../data/portfolioData';
import { CertificatePlate } from './VisualPlates';

interface DashboardLightboxProps {
  project: ProjectItem | null;
  pageIndex: number;
  onChangePage: (idx: number) => void;
  onClose: () => void;
  lang: Lang;
}

export function DashboardLightbox({
  project,
  pageIndex,
  onChangePage,
  onClose,
  lang,
}: DashboardLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;
  const page = project.pages[pageIndex] ?? project.pages[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={page.title[lang]}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl bg-[#161311] border border-stone-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#1d1916] border-b border-stone-800">
          <div className="min-w-0">
            <p className="font-mono-tabular text-[11px] text-[#e3c6a8]">{project.fileName}</p>
            <h3 className="text-sm sm:text-base font-semibold text-[#f8f3ec] truncate">
              {project.title[lang]} — {page.title[lang]}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.pages.length > 1 && (
              <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-900 border border-stone-800">
                {project.pages.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onChangePage(idx)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      idx === pageIndex
                        ? 'bg-[#e3c6a8] text-[#161210] font-semibold'
                        : 'text-stone-300 hover:bg-stone-800'
                    }`}
                  >
                    {p.tabLabel[lang]}
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close' : 'إغلاق'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-3 sm:p-5 overflow-auto flex-1 flex items-center justify-center bg-[#0f0d0c]">
          <img
            src={page.imageSrc}
            alt={page.imageAlt[lang]}
            referrerPolicy="no-referrer"
            className="w-full max-h-[75vh] object-contain rounded-lg border border-stone-800 bg-white"
          />
        </div>

        <div className="px-4 sm:px-6 py-3 bg-[#1d1916] border-t border-stone-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-400">
          <span>{page.caption[lang]}</span>
          <span className="font-mono-tabular text-[#e3c6a8]">{project.tools}</span>
        </div>
      </div>
    </div>
  );
}

interface CertificateModalProps {
  cert: CertificateItem | null;
  onClose: () => void;
  lang: Lang;
}

export function CertificateModal({ cert, onClose, lang }: CertificateModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [cert]);

  useEffect(() => {
    if (!cert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cert.title[lang]}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-white dark:bg-[#161311] border border-stone-200 dark:border-[#e3c6a8]/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-stone-200 dark:border-stone-800">
          <div className="min-w-0">
            <span className="font-mono-tabular text-xs font-semibold text-[#9c6d42] dark:text-[#e3c6a8]">
              {cert.index} · {cert.date[lang]}
            </span>
            <h3 className="text-sm sm:text-base font-semibold text-stone-900 dark:text-[#f8f3ec] truncate">
              {cert.title[lang]} — {cert.issuer[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close' : 'إغلاق'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 sm:p-6 bg-[#f4efe7] dark:bg-[#0b0908] overflow-auto flex items-center justify-center">
          {!imgError ? (
            <img
              src={cert.imageSrc}
              alt={cert.title[lang]}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full max-h-[75vh] object-contain rounded-lg border border-stone-200 dark:border-stone-800 bg-white"
            />
          ) : (
            <CertificatePlate cert={cert} lang={lang} large />
          )}
        </div>
      </div>
    </div>
  );
}

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

export function CvModal({ open, onClose, lang }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Malak Ahmed CV' : 'السيرة الذاتية - ملك أحمد'}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#151210] border border-stone-200 dark:border-[#e3c6a8]/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-stone-200 dark:border-stone-800 print:hidden">
          <span className="font-mono-tabular text-xs font-semibold text-[#9c6d42] dark:text-[#e3c6a8]">
            {lang === 'en' ? 'Curriculum Vitae · Malak Ahmed' : 'السيرة الذاتية · ملك أحمد'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:border-[#9c6d42] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Print / Save PDF' : 'طباعة / حفظ PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close' : 'إغلاق'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-stone-800 dark:text-stone-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-stone-200 dark:border-stone-800">
            <div>
              <h3 className="font-display text-3xl font-bold text-stone-900 dark:text-[#f8f3ec]">
                {lang === 'en' ? 'Malak Ahmed' : 'ملك أحمد'}
              </h3>
              <p className="text-sm font-medium text-[#9c6d42] dark:text-[#e3c6a8]">
                {lang === 'en'
                  ? 'Data Analyst · Power BI · DAX · Star Schema · SQL'
                  : 'محللة بيانات · Power BI · DAX · Star Schema · SQL'}
              </p>
            </div>
            <div className="text-xs text-stone-600 dark:text-stone-400 space-y-0.5 sm:text-end">
              <div>{PROFILE.location[lang]}</div>
              <div>{PROFILE.email}</div>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#9c6d42] dark:text-[#e3c6a8] hover:underline"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#9c6d42] dark:text-[#e3c6a8]">
              {lang === 'en' ? 'Profile Summary' : 'الملخص المهني'}
            </h4>
            <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
              {lang === 'en'
                ? 'Business Information Systems undergraduate & Data Analyst experienced in transforming messy datasets into structured Star Schema models and interactive Power BI dashboards with custom DAX metrics.'
                : 'طالبة نظم معلومات الأعمال ومحللة بيانات متخصصة في تحويل البيانات الخام إلى نماذج Star Schema منظمة ولوحات Power BI تفاعلية مع معادلات DAX مخصصة.'}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#9c6d42] dark:text-[#e3c6a8]">
              {lang === 'en' ? 'Education' : 'التعليم'}
            </h4>
            <p className="text-sm font-semibold text-stone-900 dark:text-[#f8f3ec]">
              {lang === 'en'
                ? 'B.Sc. in Business Information Systems (BIS) — Benha University'
                : 'بكالوريوس نظم معلومات الأعمال (BIS) — جامعة بنها'}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {lang === 'en' ? 'Faculty of Commerce · 2023 – 2027' : 'كلية التجارة · 2023 – 2027'}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#9c6d42] dark:text-[#e3c6a8]">
              {lang === 'en' ? 'Experience & Certifications' : 'الخبرات والشهادات'}
            </h4>
            <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc ltr:pl-4 rtl:pr-4">
              {CERTIFICATES.map((c) => (
                <li key={c.id}>
                  <strong className="font-semibold text-stone-900 dark:text-[#f4efe8]">
                    {c.title[lang]}
                  </strong>{' '}
                  — {c.issuer[lang]} ({c.date[lang]})
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#9c6d42] dark:text-[#e3c6a8]">
              {lang === 'en' ? 'Key Projects' : 'أبرز المشاريع'}
            </h4>
            <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc ltr:pl-4 rtl:pr-4">
              <li>
                <strong className="font-semibold text-stone-900 dark:text-[#f4efe8]">
                  {lang === 'en'
                    ? 'Health Insurance Claims & Fraud Analysis (Power BI, 3 Pages)'
                    : 'تحليل مطالبات التأمين الصحي واكتشاف الاحتيال (Power BI، 3 صفحات)'}
                </strong>{' '}
                — 20K claims, 25.01bn volume, 25% fraud rate analysis.
              </li>
              <li>
                <strong className="font-semibold text-stone-900 dark:text-[#f4efe8]">
                  {lang === 'en'
                    ? 'Sales Performance Dashboard — MENA (Power BI)'
                    : 'لوحة أداء المبيعات في الشرق الأوسط (Power BI)'}
                </strong>{' '}
                — 601K sales, 47.22% profit margin across 6 countries.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MalakBiGuideProps {
  lang: Lang;
  onNavigate: (id: string) => void;
  onOpenCv: () => void;
}

export function MalakBiGuide({ lang, onNavigate, onOpenCv }: MalakBiGuideProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 ltr:right-4 rtl:left-4 z-30 flex flex-col ltr:items-end rtl:items-start gap-2.5 print:hidden">
      {open && (
        <div className="w-72 rounded-2xl bg-white/95 dark:bg-[#171310]/95 backdrop-blur-xl border border-stone-200 dark:border-[#e3c6a8]/25 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono-tabular text-xs font-semibold text-[#9c6d42] dark:text-[#e3c6a8]">
              {lang === 'en' ? 'Malak BI · Quick Guide' : 'Malak BI · دليل سريع'}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={lang === 'en' ? 'Close guide' : 'إغلاق الدليل'}
              className="text-stone-500 hover:text-stone-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            {lang === 'en'
              ? 'Jump directly to any section, inspect the Power BI dashboards, or open Malak’s CV.'
              : 'انتقل مباشرة إلى أي قسم، أو عاين لوحات Power BI، أو افتح السيرة الذاتية.'}
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onNavigate(s.id);
                  setOpen(false);
                }}
                className="text-start px-2.5 py-1.5 rounded-lg text-xs font-medium bg-stone-100/80 dark:bg-stone-800/70 text-stone-700 dark:text-stone-200 hover:bg-[#9c6d42]/15 dark:hover:bg-[#e3c6a8]/15 transition-colors truncate cursor-pointer"
              >
                {s.label[lang]}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              onOpenCv();
              setOpen(false);
            }}
            className="w-full py-2 rounded-xl text-xs font-semibold bg-[#9c6d42] text-white hover:bg-[#855a34] dark:bg-[#e3c6a8] dark:text-[#161210] dark:hover:bg-[#f3dec8] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Open CV Summary' : 'عرض السيرة الذاتية'}
          </button>
        </div>
      )}

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-[#171310]/90 backdrop-blur-md border border-stone-200 dark:border-[#e3c6a8]/25 shadow-lg hover:border-[#b8895c] dark:hover:border-[#e3c6a8]/50 transition-colors cursor-pointer"
      >
        <span className="w-7 h-7 rounded-lg bg-[#9c6d42]/15 dark:bg-[#e3c6a8]/15 flex items-center justify-center text-[#9c6d42] dark:text-[#e3c6a8]">
          <Compass className="w-4 h-4" aria-hidden="true" />
        </span>
        <span className="flex flex-col text-start leading-tight">
          <strong className="text-xs font-semibold text-stone-900 dark:text-[#f4efe8]">
            Malak BI
          </strong>
          <small className="text-[10px] text-stone-500 dark:text-stone-400">
            {lang === 'en' ? 'Interactive Portfolio Guide' : 'دليل البورتفوليو التفاعلي'}
          </small>
        </span>
      </button>
    </div>
  );
}
