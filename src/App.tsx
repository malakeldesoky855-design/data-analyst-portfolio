import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Copy,
  FileText,
  Globe,
  Handshake,
  Image as ImageIcon,
  Lightbulb,
  Linkedin,
  Mail,
  Maximize2,
  Menu,
  Moon,
  Presentation,
  Sun,
  Target,
  Users,
  X,
} from 'lucide-react';
import {
  BENHA_LOGO_SRC,
  CERTIFICATES,
  PORTRAIT_SRC,
  PROFILE,
  PROJECTS,
  SECTIONS,
  SERVICES,
  SKILLS,
  SOFT_SKILLS,
  type CertificateItem,
  type Lang,
  type ProjectItem,
} from './data/portfolioData';
import {
  BenhaUniversityLogo,
  BrandLogo,
  CertificatePlate,
  PortraitEmblem,
  SkillToolIcon,
} from './components/VisualPlates';
import { ProjectShowcase } from './components/ProjectShowcase';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  CertificateModal,
  CvModal,
  DashboardLightbox,
  MalakBiGuide,
} from './components/Modals';

type BgMode = 'glow' | 'grid' | 'clean';

const ROLE_PHRASES: Record<Lang, string[]> = {
  en: [
    'Data Analyst',
    'Power BI & DAX Specialist',
    'Star Schema Data Modeler',
    'SQL · Python · Excel Analyst',
  ],
  ar: [
    'محللة بيانات (Data Analyst)',
    'متخصصة Power BI و DAX',
    'مصممة نماذج Star Schema',
    'تحليل البيانات بـ SQL و Python و Excel',
  ],
};

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [darkMode, setDarkMode] = useState(true);
  const [bgMode, setBgMode] = useState<BgMode>('glow');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);

  const [inspectedProject, setInspectedProject] = useState<{
    project: ProjectItem;
    pageIndex: number;
  } | null>(null);
  const [inspectedCert, setInspectedCert] = useState<CertificateItem | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');
  const [portraitError, setPortraitError] = useState(false);
  const [benhaLogoError, setBenhaLogoError] = useState(false);
  const [brokenCertIds, setBrokenCertIds] = useState<Record<string, boolean>>({});
  const [skillTab, setSkillTab] = useState<'technical' | 'soft'>('technical');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(ROLE_PHRASES.en[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setPhraseIdx(0);
    setCharIdx(0);
    setIsDeleting(false);
  }, [lang]);

  useEffect(() => {
    const phrases = ROLE_PHRASES[lang];
    const currentPhrase = phrases[phraseIdx % phrases.length];

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharIdx(currentPhrase.length);
      return;
    }

    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIdx === currentPhrase.length) {
      delay = 1600;
    } else if (isDeleting && charIdx === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIdx < currentPhrase.length) {
        setCharIdx((c) => c + 1);
      } else if (!isDeleting && charIdx === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [lang, phraseIdx, charIdx, isDeleting]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [darkMode, lang]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollPct(Math.round(pct));

      const threshold = window.scrollY + window.innerHeight * 0.35;
      let currentIdx = 0;
      SECTIONS.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= threshold) {
          currentIdx = idx;
        }
      });
      setActiveSectionIdx(currentIdx);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const cycleBgMode = () => {
    setBgMode((prev) => (prev === 'glow' ? 'grid' : prev === 'grid' ? 'clean' : 'glow'));
  };

  const handleCopy = async (value: string, labelEn: string, labelAr: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyMessage(lang === 'en' ? `${labelEn} copied to clipboard.` : `تم نسخ ${labelAr}.`);
    } catch {
      setCopyMessage(value);
    }
    window.setTimeout(() => setCopyMessage(''), 2800);
  };

  const activeSection = SECTIONS[activeSectionIdx] ?? SECTIONS[0];
  const bgLabel =
    bgMode === 'glow'
      ? lang === 'en'
        ? 'Background: Glow'
        : 'الخلفية: توهج'
      : bgMode === 'grid'
      ? lang === 'en'
        ? 'Background: Grid'
        : 'الخلفية: شبكة'
      : lang === 'en'
      ? 'Background: Clean'
      : 'الخلفية: صافية';

  const navItems = SECTIONS.filter((s) => s.id !== 'services' && s.id !== 'contact');

  return (
    <div className="relative min-h-screen bg-[#faf7f2] dark:bg-[#0b0908] text-[#1e1814] dark:text-[#f4efe8] transition-colors duration-200">
      {/* Ambient Background Layer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 ${bgMode === 'grid' ? 'bg-arch-grid' : ''}`}
      >
        {bgMode === 'glow' && (
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[860px] h-[520px] rounded-full bg-[#e3c6a8]/20 dark:bg-[#b8895c]/14 blur-[130px]" />
        )}
      </div>

      {/* Mobile Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="md:hidden fixed top-0 inset-x-0 h-[2px] z-50 bg-stone-200/40 dark:bg-stone-800/40"
      >
        <div
          className="h-full bg-[#9c6d42] dark:bg-[#e3c6a8] origin-left transition-transform duration-150"
          style={{ transform: `scaleX(${scrollPct / 100})` }}
        />
      </div>

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 w-full px-4 sm:px-6 pt-3 pb-2 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto">
          <div className="flex items-center justify-between gap-4 lg:gap-8 px-4 sm:px-5 py-2.5 rounded-2xl bg-white/85 dark:bg-[#14110f]/85 backdrop-blur-xl border border-stone-200/90 dark:border-[#e3c6a8]/15 shadow-sm">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              aria-label="Malak Ahmed Home"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8895c] rounded-lg cursor-pointer"
            >
              <BrandLogo />
              <span className="font-semibold tracking-tight text-sm sm:text-base text-stone-900 dark:text-[#f4efe8] whitespace-nowrap shrink-0">
                {lang === 'en' ? 'Malak Ahmed' : 'ملك أحمد'}
              </span>
            </button>

            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-medium">
              {navItems.map((item) => {
                const idx = SECTIONS.findIndex((s) => s.id === item.id);
                const isActive = activeSectionIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8895c] rounded ${
                      isActive
                        ? 'text-[#9c6d42] dark:text-[#e3c6a8] font-semibold'
                        : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-[#f4efe8]'
                    }`}
                  >
                    {item.label[lang]}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#9c6d42] dark:bg-[#e3c6a8]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
                aria-label={lang === 'en' ? 'Switch language' : 'تغيير اللغة'}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#9c6d42] dark:text-[#e3c6a8]" aria-hidden="true" />
                <span>{lang === 'en' ? 'AR' : 'EN'}</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label="Toggle light or dark mode"
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/70 transition-colors shrink-0 cursor-pointer"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-[#e3c6a8]" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4 text-[#9c6d42]" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold bg-[#9c6d42] text-white hover:bg-[#855a34] dark:bg-[#e3c6a8] dark:text-[#161210] dark:hover:bg-[#f3dec8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lang === 'en' ? 'Contact Me' : 'تواصل معي'}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden mt-2 p-3 rounded-2xl bg-white/95 dark:bg-[#14110f]/95 backdrop-blur-xl border border-stone-200 dark:border-[#e3c6a8]/15 shadow-lg grid grid-cols-2 gap-1.5">
              {SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => navigateTo(sec.id)}
                  className="text-start px-3 py-2 rounded-lg text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70 cursor-pointer"
                >
                  {sec.label[lang]}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Side Section Scroll Rail */}
      <aside
        aria-label="Section scroll rail"
        className="hidden md:flex fixed top-1/2 -translate-y-1/2 ltr:right-4 lg:right-7 rtl:left-4 lg:rtl:left-7 z-30 flex-col items-center gap-3 select-none"
      >
        <div className="flex flex-col items-center text-center mb-1">
          <span className="font-mono-tabular text-[10px] tracking-[0.18em] text-[#9c6d42] dark:text-[#e3c6a8] font-semibold">
            {activeSection.code}
          </span>
          <span className="font-mono-tabular text-[11px] text-stone-500 dark:text-stone-400">
            {activeSection.index}
          </span>
        </div>

        <div className="relative flex items-center justify-center rounded-full px-2.5 py-3 bg-white/80 dark:bg-[#161210]/80 backdrop-blur-md border border-stone-200/80 dark:border-[#e3c6a8]/15 shadow-sm">
          <div className="relative w-[3px] rounded-full bg-stone-200 dark:bg-stone-800" style={{ height: '224px' }}>
            <div
              className="absolute inset-x-0 top-0 h-full origin-top rounded-full bg-gradient-to-b from-[#e3c6a8] to-[#b8895c] transition-transform duration-150 ease-out"
              style={{ transform: `scaleY(${Math.max(0.04, scrollPct / 100)})` }}
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 top-0 w-3 h-3 rounded-full bg-[#b8895c] dark:bg-[#e3c6a8] ring-4 ring-[#b8895c]/20 dark:ring-[#e3c6a8]/20 shadow-sm transition-transform duration-150 ease-out pointer-events-none"
              style={{ transform: `translateY(${(scrollPct / 100) * 212}px)` }}
            />
            {SECTIONS.map((sec, idx) => {
              const topPct = (idx / (SECTIONS.length - 1)) * 100;
              const isActive = idx === activeSectionIdx;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => navigateTo(sec.id)}
                  aria-label={`${sec.code} - ${sec.label[lang]}`}
                  className="group absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8895c] rounded-full cursor-pointer"
                  style={{ top: `${topPct}%` }}
                >
                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      isActive
                        ? 'w-2 h-2 bg-[#9c6d42] dark:bg-[#f3dec8]'
                        : 'w-1.5 h-1.5 bg-stone-400/70 dark:bg-stone-600 group-hover:bg-[#b8895c] dark:group-hover:bg-[#e3c6a8]'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute ltr:right-7 rtl:left-7 whitespace-nowrap px-2.5 py-1 rounded-md text-xs font-medium border shadow-sm transition-all duration-150 ${
                      isActive
                        ? 'opacity-100 translate-x-0 bg-[#1e1814] text-[#f3dec8] border-[#b8895c]/30 dark:bg-[#e3c6a8] dark:text-[#161210] dark:border-[#e3c6a8]'
                        : 'opacity-0 ltr:translate-x-1 rtl:-translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 bg-white dark:bg-[#1c1714] text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700'
                    }`}
                  >
                    <span className="font-mono-tabular opacity-70 ltr:mr-1.5 rtl:ml-1.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {sec.label[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <span className="font-mono-tabular text-[10px] text-stone-500 dark:text-stone-400">
          {scrollPct}%
        </span>
      </aside>

      {/* Main Content */}
      <main className="relative z-10">
        {/* 01. Hero */}
        <section id="home" data-rail-code="DA 001" data-rail-index="01/08" className="scroll-mt-24 pt-6 pb-16 sm:pt-10 sm:pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pr-20 rtl:lg:pr-6 rtl:lg:pl-20">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <span className="font-mono-tabular text-xs tracking-wider text-stone-500 dark:text-stone-400">
                DA 001 · 01/08
              </span>
              <button
                type="button"
                onClick={cycleBgMode}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border border-stone-200 dark:border-stone-800 bg-white/70 dark:bg-[#161210]/70 text-stone-700 dark:text-stone-300 hover:border-[#b8895c] dark:hover:border-[#e3c6a8]/40 transition-colors cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#9c6d42] dark:text-[#e3c6a8]" aria-hidden="true" />
                <span>{bgLabel}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#9c6d42] dark:text-[#e3c6a8] mb-3">
                  <span className="w-8 h-[1.5px] bg-[#9c6d42] dark:bg-[#e3c6a8]" />
                  <span>{lang === 'en' ? 'Hello, I am' : 'مرحباً، أنا'}</span>
                </div>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.03] text-stone-900 dark:text-[#f8f3ec] text-balance">
                  <span>{lang === 'en' ? 'Malak ' : 'ملك '}</span>
                  <span className="text-[#9c6d42] dark:text-[#e3c6a8]">
                    {lang === 'en' ? 'Ahmed' : 'أحمد'}
                  </span>
                </h1>
                <div className="mt-4 min-h-[2rem] flex items-center text-lg sm:text-xl font-medium text-stone-700 dark:text-stone-200">
                  <span>
                    {ROLE_PHRASES[lang][phraseIdx % ROLE_PHRASES[lang].length].slice(0, charIdx)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-5 bg-[#9c6d42] dark:bg-[#e3c6a8] ltr:ml-1 rtl:mr-1 animate-pulse"
                  />
                </div>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-300 max-w-xl">
                  {lang === 'en'
                    ? 'Turning raw business data into clear insights and interactive Power BI dashboards for smarter decisions.'
                    : 'أحوّل البيانات الخام إلى رؤى واضحة ولوحات Power BI تفاعلية تدعم اتخاذ قرارات أذكى.'}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigateTo('projects')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#9c6d42] text-white hover:bg-[#855a34] dark:bg-[#e3c6a8] dark:text-[#161210] dark:hover:bg-[#f3dec8] transition-colors shadow-sm cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'View My Work' : 'استعرض أعمالي'}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border border-stone-300 dark:border-stone-700 bg-white/70 dark:bg-[#161210]/70 text-stone-800 dark:text-stone-200 hover:border-[#9c6d42] dark:hover:border-[#e3c6a8]/50 transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#9c6d42] dark:text-[#e3c6a8]" aria-hidden="true" />
                    <span>{lang === 'en' ? 'View CV' : 'السيرة الذاتية'}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <figure className="flex flex-col items-center">
                  <div className="relative w-64 h-64 sm:w-76 sm:h-76 lg:w-[320px] lg:h-[320px] rounded-full p-2 border border-[#b8895c]/45 dark:border-[#e3c6a8]/35 bg-white/40 dark:bg-[#171310]/60 shadow-xl">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#DFCBB3] dark:bg-[#1a1512]">
                      {!portraitError ? (
                        <img
                          src={PORTRAIT_SRC}
                          alt={
                            lang === 'en'
                              ? 'Portrait of Malak Ahmed, Data Analyst'
                              : 'صورة شخصية لملك أحمد، محللة بيانات'
                          }
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <PortraitEmblem />
                      )}
                    </div>
                  </div>
                </figure>
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className="inline-flex items-center gap-2 text-xs font-medium text-stone-500 dark:text-stone-400 hover:text-[#9c6d42] dark:hover:text-[#e3c6a8] transition-colors cursor-pointer"
              >
                <span className="w-6 h-[1px] bg-current opacity-50" />
                <span>{lang === 'en' ? 'Scroll to explore' : 'تصفّح المزيد'}</span>
                <span className="w-6 h-[1px] bg-current opacity-50" />
              </button>
            </div>
          </div>
        </section>

        {/* 02. About */}
        <section id="about" data-rail-code="DA 002" data-rail-index="02/08" className="scroll-mt-24 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pr-20 rtl:lg:pr-6 rtl:lg:pl-20">
            <div className="mb-8">
              <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#9c6d42] dark:text-[#e3c6a8] mb-2">
                {lang === 'en' ? '02. Personal Introduction' : '02. نبذة تعريفية'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#f8f3ec] max-w-3xl text-balance">
                {lang === 'en'
                  ? 'Your data is more than numbers. It can help you decide.'
                  : 'بياناتك أكثر من مجرد أرقام؛ هي دليلك لاتخاذ قرارات أفضل.'}
              </h2>
            </div>

            <div className="rounded-2xl bg-white/80 dark:bg-[#151210]/85 border border-stone-200 dark:border-[#e3c6a8]/15 p-6 sm:p-9 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9c6d42] dark:text-[#e3c6a8] mb-4">
                {lang === 'en' ? 'About Me & Value Proposition' : 'عني والقيمة التي أقدمها'}
              </p>
              <div className="space-y-4 text-base leading-relaxed text-stone-700 dark:text-stone-300 max-w-4xl">
                {lang === 'en' ? (
                  <>
                    <p>
                      I am an aspiring <strong className="font-semibold text-stone-900 dark:text-[#f4efe8]">Data Analyst</strong> passionate about transforming raw data into meaningful business insights. I help business owners and teams understand their data, monitor performance, and make smarter decisions.
                    </p>
                    <p>
                      Many businesses collect large amounts of data yet struggle to organize, analyze, and turn it into clarity. Through data cleaning, relational data modeling, and interactive Power BI dashboards, I bridge the gap between complex datasets and clear business actions.
                    </p>
                    <p>
                      I have completed end-to-end data analytics projects—building multi-table data models and interactive dashboards from start to finish—focused on understanding business requirements, solving data problems, and delivering actionable insights.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      أنا <strong className="font-semibold text-stone-900 dark:text-[#f4efe8]">محللة بيانات</strong> شغوفة بتحويل البيانات الخام إلى رؤى عملية تساعد أصحاب الأعمال والفرق على فهم أدائهم واتخاذ قرارات دقيقة.
                    </p>
                    <p>
                      تمتلك العديد من الشركات حجماً كبيراً من البيانات ولكنها تواجه صعوبة في تنظيمها وتحليلها. من خلال تنظيف البيانات ونمذجتها العلائقية وبناء لوحات Power BI التفاعلية، أربط بين الجداول المعقدة والقرارات التجارية الواضحة.
                    </p>
                    <p>
                      نفّذت مشاريع تحليل بيانات متكاملة من البداية للنهاية، بدءاً من فهم متطلبات العمل وحل مشكلات جودة البيانات وصولاً إلى بناء نماذج متعددة الجداول ولوحات معلومات تفاعلية.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 03. Education & Certificates */}
        <section id="education" data-rail-code="DA 003" data-rail-index="03/08" className="scroll-mt-24 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pr-20 rtl:lg:pr-6 rtl:lg:pl-20">
            <div className="mb-8">
              <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#9c6d42] dark:text-[#e3c6a8] mb-2">
                {lang === 'en' ? '03. Academic Foundation & Credentials' : '03. المسار الأكاديمي والشهادات'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#f8f3ec]">
                {lang === 'en' ? 'Education & Certificates' : 'التعليم والشهادات'}
              </h2>
            </div>

            <div className="rounded-2xl bg-white/80 dark:bg-[#151210]/85 border border-stone-200 dark:border-[#e3c6a8]/15 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="shrink-0 flex items-center justify-center w-20 h-20 rounded-2xl bg-white dark:bg-[#faf7f2] border border-stone-200 dark:border-[#e3c6a8]/25 p-2 shadow-sm overflow-hidden">
                  {!benhaLogoError ? (
                    <img
                      src={BENHA_LOGO_SRC}
                      alt={lang === 'en' ? 'Benha University Logo' : 'شعار جامعة بنها'}
                      referrerPolicy="no-referrer"
                      onError={() => setBenhaLogoError(true)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <BenhaUniversityLogo className="w-full h-full" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-mono-tabular text-xs font-semibold text-[#9c6d42] dark:text-[#e3c6a8] mb-1.5">
                    2023 – 2027
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-stone-900 dark:text-[#f8f3ec]">
                    {lang === 'en'
                      ? 'B.Sc. in Business Information Systems (BIS)'
                      : 'بكالوريوس نظم معلومات الأعمال (BIS)'}
                  </h3>
                  <p className="text-sm font-medium text-stone-600 dark:text-stone-400 mt-1">
                    {lang === 'en'
                      ? 'Faculty of Commerce — Benha University'
                      : 'كلية التجارة — جامعة بنها'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {CERTIFICATES.map((cert) => (
                <article
                  key={cert.id}
                  className="rounded-2xl bg-white/85 dark:bg-[#151210]/85 border border-stone-200 dark:border-[#e3c6a8]/15 overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setInspectedCert(cert)}
                      aria-label={`${lang === 'en' ? 'Inspect Certificate:' : 'معاينة الشهادة:'} ${cert.title[lang]}`}
                      className="group relative w-full aspect-[4/3] bg-[#f4efe7] dark:bg-[#1a1613] p-2.5 overflow-hidden border-b border-stone-200 dark:border-stone-800 cursor-pointer flex items-center justify-center"
                    >
                      {!brokenCertIds[cert.id] ? (
                        <img
                          src={cert.imageSrc}
                          alt={cert.title[lang]}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenCertIds((prev) => ({ ...prev, [cert.id]: true }))
                          }
                          className="w-full h-full object-contain rounded-md transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]">
                          <CertificatePlate cert={cert} lang={lang} />
                        </div>
                      )}
                      <span className="absolute bottom-2.5 ltr:right-2.5 rtl:left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-black/80 text-[#f3dec8] opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Inspect Certificate' : 'معاينة الشهادة'}</span>
                      </span>
                    </button>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular text-[#9c6d42] dark:text-[#e3c6a8] mb-1.5">
                        <span>{cert.index}</span>
                        <span>{cert.date[lang]}</span>
                      </div>
                      <h3 className="text-base font-semibold text-stone-900 dark:text-[#f8f3ec] leading-snug">
                        {cert.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-stone-600 dark:text-stone-400">
                        {cert.issuer[lang]}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                        {cert.description[lang]}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04. Skills */}
        <section id="skills" data-rail-code="DA 004" data-rail-index="04/08" className="scroll-mt-24 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pr-20 rtl:lg:pr-6 rtl:lg:pl-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
              <div>
                <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#9c6d42] dark:text-[#e3c6a8] mb-2">
                  {lang === 'en' ? '04. Technical & Soft Skills' : '04. المهارات التقنية والشخصية'}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#f8f3ec]">
                  {lang === 'en' ? 'Skills Tied to Business Outcomes' : 'مهارات مرتبطة بنتائج الأعمال'}
                </h2>
              </div>

              {/* Horizontal Skill Category Switcher */}
              <div
                role="tablist"
                aria-label={lang === 'en' ? 'Skill categories' : 'تصنيفات المهارات'}
                className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/85 dark:bg-[#151210]/90 border border-stone-200 dark:border-[#e3c6a8]/20 shadow-sm self-start md:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={skillTab === 'technical'}
                  onClick={() => setSkillTab('technical')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    skillTab === 'technical'
                      ? 'bg-[#9c6d42] text-white dark:bg-[#e3c6a8] dark:text-[#161210] shadow-sm'
                      : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/70'
                  }`}
                >
                  <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Technical Skills' : 'المهارات التقنية'}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={skillTab === 'soft'}
                  onClick={() => setSkillTab('soft')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    skillTab === 'soft'
                      ? 'bg-[#9c6d42] text-white dark:bg-[#e3c6a8] dark:text-[#161210] shadow-sm'
                      : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/70'
                  }`}
                >
                  <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Soft Skills' : 'المهارات الشخصية'}</span>
                </button>
              </div>
            </div>

            <div className="overflow-hidden">
              <div
                className={`flex w-[200%] items-start transition-transform duration-300 ease-out ${
                  skillTab === 'technical'
                    ? 'translate-x-0'
                    : 'ltr:-translate-x-1/2 rtl:translate-x-1/2'
                }`}
              >
                {/* Technical Skills Panel */}
                <div
                  role="tabpanel"
                  aria-hidden={skillTab !== 'technical'}
                  className={`w-1/2 shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 transition-opacity duration-200 ${
                    skillTab === 'technical' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  {SKILLS.map((skill) => (
                    <article
                      key={skill.title.en}
                      className="rounded-2xl bg-white/85 dark:bg-[#151210]/90 border border-stone-200 dark:border-[#e3c6a8]/15 p-5 shadow-sm flex items-center gap-4"
                    >
                      <div className="shrink-0 w-13 h-13 rounded-xl bg-stone-50 dark:bg-[#1e1916] border border-stone-200/80 dark:border-[#e3c6a8]/15 flex items-center justify-center">
                        <SkillToolIcon iconId={skill.iconId} className="w-7 h-7" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#9c6d42] dark:text-[#e3c6a8] mb-0.5">
                          {skill.category[lang]}
                        </p>
                        <h3 className="text-base sm:text-lg font-semibold text-stone-900 dark:text-[#f8f3ec] leading-snug">
                          {skill.title[lang]}
                        </h3>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Soft Skills Panel */}
                <div
                  role="tabpanel"
                  aria-hidden={skillTab !== 'soft'}
                  className={`w-1/2 shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 transition-opacity duration-200 ${
                    skillTab === 'soft' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  {SOFT_SKILLS.map((soft) => {
                    const SoftIcon =
                      soft.iconId === 'presentation'
                        ? Presentation
                        : soft.iconId === 'target'
                        ? Target
                        : soft.iconId === 'lightbulb'
                        ? Lightbulb
                        : soft.iconId === 'handshake'
                        ? Handshake
                        : Users;
                    return (
                      <article
                        key={soft.index}
                        className="rounded-2xl bg-white/85 dark:bg-[#151210]/90 border border-stone-200 dark:border-[#e3c6a8]/15 p-5 shadow-sm flex items-center gap-4"
                      >
                        <div className="shrink-0 w-12 h-12 rounded-xl bg-stone-50 dark:bg-[#1e1916] border border-stone-200/80 dark:border-[#e3c6a8]/15 flex items-center justify-center text-[#9c6d42] dark:text-[#e3c6a8]">
                          <SoftIcon className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono-tabular text-[11px] font-semibold text-[#9c6d42] dark:text-[#e3c6a8] block mb-0.5">
                            {soft.index}
                          </span>
                          <h3 className="text-base sm:text-lg font-semibold text-stone-900 dark:text-[#f8f3ec] leading-snug">
                            {soft.title[lang]}
                          </h3>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05. Services */}
        <section id="services" data-rail-code="DA 005" data-rail-index="05/08" className="scroll-mt-24 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pr-20 rtl:lg:pr-6 rtl:lg:pl-20">
            <div className="mb-8">
              <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#9c6d42] dark:text-[#e3c6a8] mb-2">
                {lang === 'en' ? '05. How I Can Help' : '05. كيف يمكنني مساعدتك'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#f8f3ec]">
                {lang === 'en' ? 'Analytics Services' : 'خدمات تحليل البيانات'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SERVICES.map((srv) => (
                <article
                  key={srv.index}
                  className="rounded-2xl bg-white/80 dark:bg-[#151210]/85 border border-stone-200 dark:border-[#e3c6a8]/15 p-6 shadow-sm"
                >
                  <span className="font-mono-tabular text-xs font-semibold text-[#9c6d42] dark:text-[#e3c6a8]">
                    {srv.index}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-stone-900 dark:text-[#f8f3ec]">
                    {srv.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                    {srv.description[lang]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06. Projects (With Real Attached Power BI Dashboard Screenshots) */}
        <ProjectShowcase
          projects={PROJECTS}
          lang={lang}
          onInspect={(project, pageIndex) => setInspectedProject({ project, pageIndex })}
        />

        {/* 07. Client Reviews & Endorsements */}
        <TestimonialsSection lang={lang} />

        {/* 08. Contact */}
        <section id="contact" data-rail-code="DA 008" data-rail-index="08/08" className="scroll-mt-24 py-14 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pr-20 rtl:lg:pr-6 rtl:lg:pl-20">
            <div className="rounded-2xl bg-white/85 dark:bg-[#151210]/90 border border-stone-200 dark:border-[#e3c6a8]/20 p-7 sm:p-12 text-center shadow-sm">
              <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#9c6d42] dark:text-[#e3c6a8] mb-2">
                {lang === 'en' ? "08. Let's Connect" : '08. لنتواصل'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#f8f3ec] max-w-2xl mx-auto text-balance">
                {lang === 'en'
                  ? 'Ready to Turn Your Data into Clarity?'
                  : 'هل أنت مستعد لتحويل بياناتك إلى وضوح وقرارات ذكية؟'}
              </h2>
              <p className="mt-3 text-base text-stone-600 dark:text-stone-300 max-w-xl mx-auto leading-relaxed">
                {lang === 'en'
                  ? "If you're looking to organize your data, monitor KPIs, or build interactive Power BI dashboards—or hiring for a Data Analyst role—let's connect!"
                  : 'إذا كنت تبحث عن تنظيم بياناتك أو متابعة مؤشرات الأداء وبناء لوحات Power BI تفاعلية—أو تبحث عن محللة بيانات لفريقك—يسعدني تواصلك!'}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#9c6d42] text-white hover:bg-[#855a34] dark:bg-[#e3c6a8] dark:text-[#161210] dark:hover:bg-[#f3dec8] transition-colors shadow-sm"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Connect on LinkedIn' : 'تواصل عبر LinkedIn'}</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-[#1c1714] text-stone-800 dark:text-stone-200 hover:border-[#9c6d42] dark:hover:border-[#e3c6a8]/50 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#9c6d42] dark:text-[#e3c6a8]" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Send Email' : 'إرسال بريد إلكتروني'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.linkedin, 'LinkedIn URL', 'رابط LinkedIn')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-[#1c1714] text-stone-800 dark:text-stone-200 hover:border-[#9c6d42] dark:hover:border-[#e3c6a8]/50 transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-[#9c6d42] dark:text-[#e3c6a8]" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Copy LinkedIn' : 'نسخ LinkedIn'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'Email', 'البريد الإلكتروني')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-[#1c1714] text-stone-800 dark:text-stone-200 hover:border-[#9c6d42] dark:hover:border-[#e3c6a8]/50 transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-[#9c6d42] dark:text-[#e3c6a8]" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Copy Email' : 'نسخ البريد'}</span>
                </button>
              </div>

              <p role="status" aria-live="polite" className="mt-3 min-h-[1.25rem] text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {copyMessage}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-stone-200/80 dark:border-stone-800/80 py-7">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pr-20 rtl:lg:pr-6 rtl:lg:pl-20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500 dark:text-stone-400">
          <p>
            {lang === 'en'
              ? '© 2026 Malak Ahmed · Data Analyst Portfolio'
              : '© 2026 ملك أحمد · بورتفوليو محللة البيانات'}
          </p>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="hover:text-[#9c6d42] dark:hover:text-[#e3c6a8] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Back to top ↑' : 'العودة للأعلى ↑'}
          </button>
        </div>
      </footer>

      <MalakBiGuide lang={lang} onNavigate={navigateTo} onOpenCv={() => setCvOpen(true)} />

      {/* Modals */}
      <DashboardLightbox
        project={inspectedProject?.project ?? null}
        pageIndex={inspectedProject?.pageIndex ?? 0}
        onChangePage={(idx) =>
          setInspectedProject((prev) => (prev ? { ...prev, pageIndex: idx } : null))
        }
        onClose={() => setInspectedProject(null)}
        lang={lang}
      />

      <CertificateModal
        cert={inspectedCert}
        onClose={() => setInspectedCert(null)}
        lang={lang}
      />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} lang={lang} />
    </div>
  );
}
