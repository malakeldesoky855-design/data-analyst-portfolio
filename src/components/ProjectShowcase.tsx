import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BarChart3, Maximize2 } from 'lucide-react';
import type { DashboardPage, Lang, ProjectItem } from '../data/portfolioData';

interface ProjectShowcaseProps {
  projects: ProjectItem[];
  lang: Lang;
  onInspect: (project: ProjectItem, pageIndex: number) => void;
}

export function ProjectShowcase({ projects, lang, onInspect }: ProjectShowcaseProps) {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [pageIndexByProject, setPageIndexByProject] = useState<Record<string, number>>({
    'health-insurance': 0,
    'sales-mena': 0,
  });
  const [detailTabByProject, setDetailTabByProject] = useState<Record<string, 'insights' | 'modeling'>>({
    'health-insurance': 'insights',
    'sales-mena': 'insights',
  });
  const [brokenImageKeys, setBrokenImageKeys] = useState<Record<string, boolean>>({});

  const scrollToProject = (idx: number) => {
    const clamped = (idx + projects.length) % projects.length;
    setActiveProjectIdx(clamped);
    const container = sliderRef.current;
    if (!container) return;
    const child = container.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    }
  };

  const handleScroll = () => {
    const container = sliderRef.current;
    if (!container) return;
    const width = container.clientWidth;
    if (width <= 0) return;
    const idx = Math.round(Math.abs(container.scrollLeft) / width);
    if (idx !== activeProjectIdx && idx >= 0 && idx < projects.length) {
      setActiveProjectIdx(idx);
    }
  };

  return (
    <section id="projects" data-rail-code="DA 006" data-rail-index="06/08" className="scroll-mt-24 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pr-20 rtl:lg:pr-6 rtl:lg:pl-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#9c6d42] dark:text-[#e3c6a8] mb-2">
              {lang === 'en' ? '06. Case Studies' : '06. دراسات الحالة'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#f8f3ec]">
              {lang === 'en' ? 'Featured Power BI Projects' : 'أبرز مشاريع Power BI'}
            </h2>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400 max-w-xl">
              {lang === 'en'
                ? 'Switch between projects or inspect each interactive Power BI report page in fullscreen.'
                : 'تنقل بين المشاريع أو افتح كل صفحة من تقارير Power BI في وضع العرض الكامل.'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToProject(activeProjectIdx - 1)}
              aria-label={lang === 'en' ? 'Previous project' : 'المشروع السابق'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-[#161210] text-stone-700 dark:text-stone-200 hover:border-[#9c6d42] dark:hover:border-[#e3c6a8] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-1.5 px-2">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => scrollToProject(idx)}
                  aria-label={`${lang === 'en' ? 'Project' : 'مشروع'} ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeProjectIdx === idx
                      ? 'w-6 bg-[#9c6d42] dark:bg-[#e3c6a8]'
                      : 'w-2 bg-stone-300 dark:bg-stone-700'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToProject(activeProjectIdx + 1)}
              aria-label={lang === 'en' ? 'Next project' : 'المشروع التالي'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-[#161210] text-stone-700 dark:text-stone-200 hover:border-[#9c6d42] dark:hover:border-[#e3c6a8] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          tabIndex={0}
          aria-label={lang === 'en' ? 'Projects horizontal slider' : 'شريط المشاريع'}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8895c] rounded-2xl"
        >
          {projects.map((project) => {
            const activePageIdx = pageIndexByProject[project.id] ?? 0;
            const currentPage: DashboardPage = project.pages[activePageIdx] ?? project.pages[0];
            const detailTab = detailTabByProject[project.id] ?? 'insights';
            const imgKey = `${project.id}:${currentPage.id}`;
            const isBroken = brokenImageKeys[imgKey];

            return (
              <article
                key={project.id}
                className="w-full shrink-0 snap-start rounded-2xl bg-white/85 dark:bg-[#151210]/90 border border-stone-200 dark:border-[#e3c6a8]/15 p-5 sm:p-7 shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Real Power BI Screenshot Preview Frame */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="rounded-xl bg-[#161311] border border-stone-800 overflow-hidden">
                      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#1d1916] border-b border-stone-800">
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/90" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/90" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/90" />
                        </div>
                        <span className="font-mono-tabular text-xs text-stone-300 truncate">
                          {project.fileName}
                        </span>
                        <button
                          type="button"
                          onClick={() => onInspect(project, activePageIdx)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-stone-800 hover:bg-stone-700 text-[#e3c6a8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{lang === 'en' ? 'Inspect' : 'معاينة'}</span>
                        </button>
                      </div>

                      <div className="p-2.5 sm:p-3">
                        <button
                          type="button"
                          onClick={() => onInspect(project, activePageIdx)}
                          aria-label={`${lang === 'en' ? 'Inspect dashboard:' : 'معاينة اللوحة:'} ${currentPage.title[lang]}`}
                          className="group relative block w-full rounded-md overflow-hidden border border-stone-700/60 bg-[#0f0d0c] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c6a8]"
                        >
                          {!isBroken ? (
                            <img
                              src={currentPage.imageSrc}
                              alt={currentPage.imageAlt[lang]}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImageKeys((prev) => ({ ...prev, [imgKey]: true }))
                              }
                              className="w-full aspect-[16/10] object-contain bg-[#f7f5f0] dark:bg-[#1a1613] transition-transform duration-300 group-hover:scale-[1.015]"
                            />
                          ) : (
                            <div className="w-full aspect-[16/10] flex flex-col items-center justify-center gap-2 bg-[#1a1613] text-[#e3c6a8] p-6">
                              <BarChart3 className="w-8 h-8 opacity-80" />
                              <span className="text-sm font-semibold">{currentPage.title[lang]}</span>
                            </div>
                          )}

                          <span className="pointer-events-none absolute bottom-2.5 ltr:right-2.5 rtl:left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-black/80 text-[#f3dec8] opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                            <Maximize2 className="w-3 h-3" aria-hidden="true" />
                            <span>{lang === 'en' ? 'Full Screen' : 'عرض كامل'}</span>
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Multi-page Power BI tabs when project has >1 page */}
                    {project.pages.length > 1 && (
                      <div
                        role="tablist"
                        aria-label={project.title[lang]}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                      >
                        {project.pages.map((page, pIdx) => {
                          const selected = activePageIdx === pIdx;
                          return (
                            <button
                              key={page.id}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() =>
                                setPageIndexByProject((prev) => ({ ...prev, [project.id]: pIdx }))
                              }
                              className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                                selected
                                  ? 'bg-[#9c6d42] text-white border-[#9c6d42] dark:bg-[#e3c6a8] dark:text-[#161210] dark:border-[#e3c6a8] font-semibold'
                                  : 'bg-stone-100/80 dark:bg-stone-900/70 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-800 hover:border-[#b8895c]'
                              }`}
                            >
                              <div
                                aria-hidden="true"
                                className="w-11 h-7 rounded bg-[#f3f5f8] border border-stone-300 dark:border-stone-700 overflow-hidden shrink-0"
                              >
                                <img
                                  src={page.imageSrc}
                                  alt=""
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                              <span className="truncate">{page.tabLabel[lang]}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {currentPage.caption[lang]}
                    </p>
                  </div>

                  {/* Right: Case Study Details */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                    <div>
                      <p className="text-xs font-medium text-[#9c6d42] dark:text-[#e3c6a8]">
                        {project.kicker[lang]}
                      </p>
                      <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-stone-900 dark:text-[#f8f3ec]">
                        {project.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs font-mono-tabular text-stone-500 dark:text-stone-400">
                        {project.tools}
                      </p>

                      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                        {project.kpis.map((kpi) => (
                          <div
                            key={kpi.label.en}
                            className="rounded-xl bg-stone-50 dark:bg-[#1c1714] border border-stone-200/80 dark:border-stone-800 px-3 py-2.5"
                          >
                            <div className="font-mono-tabular text-lg font-bold text-[#9c6d42] dark:text-[#e3c6a8]">
                              {kpi.value}
                            </div>
                            <div className="text-xs text-stone-600 dark:text-stone-400">
                              {kpi.label[lang]}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="inline-flex p-1 rounded-xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 mb-3">
                        <button
                          type="button"
                          onClick={() =>
                            setDetailTabByProject((prev) => ({ ...prev, [project.id]: 'insights' }))
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            detailTab === 'insights'
                              ? 'bg-white dark:bg-[#231d19] text-stone-900 dark:text-[#f3dec8] shadow-sm'
                              : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                          }`}
                        >
                          {lang === 'en' ? 'Key Insights' : 'أبرز النتائج'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDetailTabByProject((prev) => ({ ...prev, [project.id]: 'modeling' }))
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            detailTab === 'modeling'
                              ? 'bg-white dark:bg-[#231d19] text-stone-900 dark:text-[#f3dec8] shadow-sm'
                              : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                          }`}
                        >
                          {lang === 'en' ? 'Challenge & Modeling' : 'التحدي والنمذجة'}
                        </button>
                      </div>

                      <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300 leading-relaxed list-disc ltr:pl-4 rtl:pr-4">
                        {(detailTab === 'insights'
                          ? project.insights[lang]
                          : project.modeling[lang]
                        ).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
