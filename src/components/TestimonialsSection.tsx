import React, { useEffect, useState } from 'react';
import { MessageSquarePlus, Quote, Star, Trash2 } from 'lucide-react';
import {
  VERIFIED_ENDORSEMENT,
  type ClientReview,
  type Lang,
} from '../data/portfolioData';

const STORAGE_KEY = 'malak_portfolio_client_reviews_v1';

interface TestimonialsSectionProps {
  lang: Lang;
}

export function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const [clientReviews, setClientReviews] = useState<ClientReview[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ClientReview[]) : [];
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [projectType, setProjectType] = useState('');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [statusNote, setStatusNote] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clientReviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [clientReviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;

    const newReview: ClientReview = {
      id: `review-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || (lang === 'en' ? 'Client' : 'عميل'),
      organization: organization.trim(),
      projectType:
        projectType.trim() || (lang === 'en' ? 'Power BI & Data Analytics' : 'تحليل بيانات و Power BI'),
      rating,
      quote: quote.trim(),
      date: new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'ar-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    setClientReviews((prev) => [newReview, ...prev]);
    setName('');
    setRole('');
    setOrganization('');
    setProjectType('');
    setRating(5);
    setQuote('');
    setShowForm(false);
    setStatusNote(
      lang === 'en'
        ? 'Thank you! Your review has been added.'
        : 'شكراً لك! تم إضافة رأيك بنجاح.'
    );
    window.setTimeout(() => setStatusNote(''), 3500);
  };

  const handleRemove = (id: string) => {
    setClientReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const endorsement = VERIFIED_ENDORSEMENT[lang];

  return (
    <section
      id="testimonials"
      data-rail-code="DA 007"
      data-rail-index="07/08"
      className="scroll-mt-24 py-14 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:pr-20 rtl:lg:pr-6 rtl:lg:pl-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#9c6d42] dark:text-[#e3c6a8] mb-2">
              {lang === 'en' ? '07. Endorsements & Client Feedback' : '07. التوصيات وآراء العملاء'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-[#f8f3ec]">
              {lang === 'en' ? 'What Teams & Clients Say' : 'آراء العملاء وفرق العمل'}
            </h2>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
              {lang === 'en'
                ? 'Verified leadership evaluation alongside a dedicated space for clients and collaborators to share project feedback.'
                : 'تقييم رسمي معتمد مع مساحة مخصصة للعملاء وشركاء العمل لمشاركة تقييمهم حول المشاريع.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#9c6d42] text-white hover:bg-[#855a34] dark:bg-[#e3c6a8] dark:text-[#161210] dark:hover:bg-[#f3dec8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
            <span>
              {showForm
                ? lang === 'en'
                  ? 'Cancel'
                  : 'إلغاء'
                : lang === 'en'
                ? 'Add Client Review'
                : 'أضف رأي عميل'}
            </span>
          </button>
        </div>

        {statusNote && (
          <p
            role="status"
            aria-live="polite"
            className="mb-5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
          >
            {statusNote}
          </p>
        )}

        {/* Interactive Add Review Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-6 rounded-2xl bg-white/90 dark:bg-[#151210]/95 border border-stone-200 dark:border-[#e3c6a8]/20 p-5 sm:p-7 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-stone-200/80 dark:border-stone-800/80">
              <h3 className="text-base font-semibold text-stone-900 dark:text-[#f8f3ec]">
                {lang === 'en' ? 'Share Your Experience Working with Malak' : 'شارك تجربتك في العمل مع ملك'}
              </h3>
              <div className="flex items-center gap-1" role="group" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`${star} ${lang === 'en' ? 'stars' : 'نجوم'}`}
                    className="p-0.5 cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 transition-colors ${
                        star <= rating
                          ? 'fill-[#b8895c] text-[#b8895c] dark:fill-[#e3c6a8] dark:text-[#e3c6a8]'
                          : 'text-stone-300 dark:text-stone-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-stone-700 dark:text-stone-300">
                  {lang === 'en' ? 'Full Name *' : 'الاسم بالكامل *'}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. Sarah Hassan' : 'مثال: سارة حسن'}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 dark:bg-[#1c1714] border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-[#f4efe8] focus:outline-none focus:border-[#9c6d42] dark:focus:border-[#e3c6a8]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-stone-700 dark:text-stone-300">
                  {lang === 'en' ? 'Role / Title' : 'المسمى الوظيفي'}
                </span>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. Operations Manager' : 'مثال: مدير العمليات'}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 dark:bg-[#1c1714] border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-[#f4efe8] focus:outline-none focus:border-[#9c6d42] dark:focus:border-[#e3c6a8]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-stone-700 dark:text-stone-300">
                  {lang === 'en' ? 'Company / Organization' : 'الشركة أو الجهة'}
                </span>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. Nile Retail Group' : 'مثال: شركة النيل للتجزئة'}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 dark:bg-[#1c1714] border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-[#f4efe8] focus:outline-none focus:border-[#9c6d42] dark:focus:border-[#e3c6a8]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-stone-700 dark:text-stone-300">
                  {lang === 'en' ? 'Project / Service' : 'المشروع أو الخدمة'}
                </span>
                <input
                  type="text"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. Sales Power BI Dashboard' : 'مثال: لوحة مبيعات Power BI'}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 dark:bg-[#1c1714] border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-[#f4efe8] focus:outline-none focus:border-[#9c6d42] dark:focus:border-[#e3c6a8]"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-stone-700 dark:text-stone-300">
                {lang === 'en' ? 'Feedback / Outcome *' : 'رأيك وتأثير العمل *'}
              </span>
              <textarea
                required
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Describe the data problem, clarity gained, or dashboard experience...'
                    : 'اكتب عن جودة التحليل، وضوح لوحة المعلومات، أو تجربتك في العمل...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 dark:bg-[#1c1714] border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-[#f4efe8] focus:outline-none focus:border-[#9c6d42] dark:focus:border-[#e3c6a8]"
              />
            </label>

            <div className="flex justify-end gap-2">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#9c6d42] text-white hover:bg-[#855a34] dark:bg-[#e3c6a8] dark:text-[#161210] dark:hover:bg-[#f3dec8] transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Publish Review' : 'نشر التقييم'}
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Verified Orient Insurance Endorsement */}
          <article className="rounded-2xl bg-white/85 dark:bg-[#151210]/90 border border-stone-200 dark:border-[#e3c6a8]/20 p-6 sm:p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <Quote className="w-5 h-5 text-[#9c6d42] dark:text-[#e3c6a8]" aria-hidden="true" />
                <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: endorsement.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5 fill-[#b8895c] text-[#b8895c] dark:fill-[#e3c6a8] dark:text-[#e3c6a8]"
                    />
                  ))}
                </div>
              </div>

              <blockquote className="text-base leading-relaxed text-stone-800 dark:text-stone-200">
                “{endorsement.quote}”
              </blockquote>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800/80 space-y-1">
              <div className="text-sm font-semibold text-stone-900 dark:text-[#f8f3ec]">
                {endorsement.name}
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400">
                {endorsement.role} · {endorsement.organization}
              </div>
              <div className="font-mono-tabular text-[11px] text-[#9c6d42] dark:text-[#e3c6a8]">
                {endorsement.verifiedSource} · {endorsement.date}
              </div>
            </div>
          </article>

          {/* Submitted Client Reviews OR Dedicated Client Review Slot */}
          {clientReviews.length > 0 ? (
            clientReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl bg-white/85 dark:bg-[#151210]/90 border border-stone-200 dark:border-[#e3c6a8]/15 p-6 sm:p-7 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#b8895c] text-[#b8895c] dark:fill-[#e3c6a8] dark:text-[#e3c6a8]"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemove(review.id)}
                      aria-label={lang === 'en' ? 'Remove review' : 'حذف التقييم'}
                      className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <blockquote className="text-base leading-relaxed text-stone-800 dark:text-stone-200">
                    “{review.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800/80 space-y-1">
                  <div className="text-sm font-semibold text-stone-900 dark:text-[#f8f3ec]">
                    {review.name}
                  </div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">
                    {review.role}
                    {review.organization ? ` · ${review.organization}` : ''}
                  </div>
                  <div className="font-mono-tabular text-[11px] text-[#9c6d42] dark:text-[#e3c6a8]">
                    {review.projectType} · {review.date}
                  </div>
                </div>
              </article>
            ))
          ) : (
            <article className="rounded-2xl bg-white/60 dark:bg-[#151210]/60 border border-dashed border-stone-300 dark:border-[#e3c6a8]/25 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="font-mono-tabular text-xs font-semibold text-[#9c6d42] dark:text-[#e3c6a8]">
                  {lang === 'en' ? 'Client Feedback Space' : 'مساحة آراء العملاء'}
                </p>
                <h3 className="text-lg font-semibold text-stone-900 dark:text-[#f8f3ec]">
                  {lang === 'en'
                    ? 'Worked together on a dashboard or analysis?'
                    : 'هل تعاونّا معاً في لوحة بيانات أو مشروع تحليل؟'}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {lang === 'en'
                    ? 'Client testimonials and project outcomes appear here. Click "Add Client Review" to share feedback on data clarity, Power BI usability, or business impact.'
                    : 'تظهر هنا تقييمات العملاء وتجاربهم مع المشاريع. اضغط على "أضف رأي عميل" لإضافة تقييم حول وضوح البيانات وسهولة استخدام لوحة المعلومات.'}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200/70 dark:border-stone-800/70">
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#9c6d42] dark:text-[#e3c6a8] hover:underline cursor-pointer"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Write the first client review →' : 'اكتب أول تقييم عميل ←'}</span>
                </button>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
