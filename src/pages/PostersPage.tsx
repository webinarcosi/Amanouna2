import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Pause, Play, ChevronRight, ChevronLeft } from 'lucide-react';
import { PageId, POSTERS } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PageFooterNav } from '../components/PageFooterNav';

interface PostersPageProps {
  onNavigate: (page: PageId) => void;
}

export function PostersPage({ onNavigate }: PostersPageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % POSTERS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentPoster = POSTERS[activeIdx];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % POSTERS.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + POSTERS.length) % POSTERS.length);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-sm font-bold text-teal-700">ملصقات وعروض متحركة مصممة بالذكاء البصري</p>
        <h1 className="mb-3 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
          الملصقات التوعوية والقصص المتحركة
        </h1>
        <p className="text-base text-slate-600 sm:text-lg">
          شاهد العرض المتحرك للقصص التوعوية، أو حمّل الملصقات التربوية الجاهزة للطباعة والتعليق في الأقسام والممرات المدرسية الجزائرية.
        </p>

        {/* Google Drive Folder Banner */}
        <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-teal-200 bg-teal-50/70 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-base font-bold text-teal-900">
              مجلد الملصقات الرسمي على Google Drive
            </h2>
            <p className="mt-0.5 text-sm text-teal-800">
              يمكنكم استعراض وتحميل كافة الملصقات الإضافية مباشرة من مجلد Google Drive المخصص للمبادرة.
            </p>
          </div>
          <a
            href="https://drive.google.com/drive/folders/1BfeELNFQiVbFgDOXvIi-hMJkz8FAxvJ-?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-5 py-2.5 font-display text-sm font-bold text-white transition-colors hover:bg-[#0F766E]"
          >
            <span>فتح مجلد Google Drive</span>
          </a>
        </div>
      </div>

      {/* Interactive Animated Story Stage */}
      <section
        aria-label="العرض المتحرك للملصقات التوعوية"
        className="mb-14 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-display text-xs font-bold text-teal-700 tabular-nums">
              مشهد {activeIdx + 1} من {POSTERS.length} · {currentPoster.audience}
            </span>
            <h2 className="mt-1 font-display text-xl font-extrabold text-[#0F4C81]">
              {currentPoster.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="المشهد السابق"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-sky-50 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F4C81] px-4 font-display text-xs font-bold text-white hover:bg-[#1D63B8] cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>إيقاف العرض</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>تشغيل العرض</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="المشهد التالي"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-sky-50 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPoster.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-video w-full overflow-hidden"
              >
                <motion.div
                  animate={isPlaying ? { scale: [1, 1.05] } : { scale: 1 }}
                  transition={{ duration: 4.5, ease: 'linear' }}
                  className="h-full w-full"
                >
                  <ResilientImage
                    src={currentPoster.imageSrc}
                    alt={currentPoster.title}
                    fallbackTitle={currentPoster.title}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 text-white">
                  <p className="font-display text-lg font-extrabold">{currentPoster.slogan}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div>
              <h3 className="mb-2 font-display text-lg font-bold text-slate-900">
                الرسالة التربوية للمشهد
              </h3>
              <p className="text-base leading-relaxed text-slate-600">{currentPoster.description}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={currentPoster.imageSrc}
                download={`${currentPoster.id}.jpg`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-4 py-2.5 font-display text-sm font-bold text-white hover:bg-[#C2410C]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>تحميل الملصق للطباعة</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate(currentPoster.targetPage)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-display text-sm font-bold text-[#0F4C81] hover:bg-sky-50 cursor-pointer"
              >
                <span>افتح الصفحة المرتبطة</span>
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex flex-wrap gap-2 pt-2">
              {POSTERS.map((poster, idx) => (
                <button
                  key={poster.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`عرض ${poster.title}`}
                  className={`rounded-md border px-3 py-1.5 font-display text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                    idx === activeIdx
                      ? 'border-[#0F4C81] bg-sky-50 text-[#0F4C81]'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {idx + 1}. {poster.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Printable Posters Gallery */}
      <section aria-label="معرض الملصقات التوعوية">
        <h2 className="mb-6 font-display text-2xl font-extrabold text-slate-900">
          جميع الملصقات التوعوية الجاهزة للطباعة
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {POSTERS.map((poster) => (
            <motion.article
              key={poster.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <ResilientImage
                  src={poster.imageSrc}
                  alt={poster.title}
                  fallbackTitle={poster.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-bold text-teal-700">{poster.audience}</p>
                  <h3 className="mt-1 font-display text-lg font-extrabold text-[#0F4C81]">
                    {poster.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{poster.slogan}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <a
                    href={poster.imageSrc}
                    download={`${poster.id}.jpg`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#EA580C] hover:underline"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>تحميل الملصق</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate(poster.targetPage)}
                    className="font-display text-xs font-bold text-[#0F4C81] hover:underline cursor-pointer"
                  >
                    زيارة الصفحة ←
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <PageFooterNav
        prevPage={{ id: 'administration', label: 'فضاء الإدارة' }}
        nextPage={{ id: 'quiz', label: 'اختبر معلوماتك' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
