import { useState } from 'react';
import { Award, CheckCircle2, XCircle } from 'lucide-react';
import { PageId, QUIZ_QUESTIONS } from '../data/siteData';
import { PageFooterNav } from '../components/PageFooterNav';

interface QuizPageProps {
  onNavigate: (page: PageId) => void;
}

export function QuizPage({ onNavigate }: QuizPageProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleSelect = (idx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-bold text-teal-700">نشاط تفاعلي للتلاميذ والأسرة</p>
        <h1 className="mb-3 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
          اختبر معلوماتك
        </h1>
        <p className="text-base text-slate-600">
          أجب عن 5 أسئلة لتتأكد من معرفتك بطرق الوقاية والتصرف السليم ضد التنمر المدرسي.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        {!finished ? (
          <div>
            <div className="mb-3 flex items-center justify-between text-sm font-bold text-[#0F4C81] tabular-nums">
              <span>
                السؤال {currentIdx + 1} من {QUIZ_QUESTIONS.length}
              </span>
              <span>النتيجة الحالية: {score}</span>
            </div>

            <div className="mb-7 h-2 w-full overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
              <div
                className="h-full bg-teal-600 transition-all duration-200"
                style={{ width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>

            <h2 className="mb-5 font-display text-xl font-bold text-slate-900">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedIdx === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                const hasAnswered = selectedIdx !== null;

                let btnStyle = 'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 hover:bg-sky-50';
                if (hasAnswered && isCorrect) {
                  btnStyle = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-bold';
                } else if (hasAnswered && isSelected && !isCorrect) {
                  btnStyle = 'border-red-300 bg-red-50 text-red-900 font-bold';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelect(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-right text-sm transition-colors sm:text-base ${
                      hasAnswered ? 'cursor-default' : 'cursor-pointer'
                    } ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {hasAnswered && isCorrect && (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        صحيح
                      </span>
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-red-700">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        غير موفقة
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedIdx !== null && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-lg border p-4 text-sm font-medium ${
                  selectedIdx === currentQuestion.correctIndex
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {currentQuestion.explanation}
              </div>
            )}

            {selectedIdx !== null && (
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-lg bg-[#EA580C] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[#C2410C] cursor-pointer"
                >
                  {currentIdx === QUIZ_QUESTIONS.length - 1 ? 'عرض النتيجة النهائية' : 'السؤال التالي'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="py-4 text-center">
            <Award className="mx-auto mb-3 h-14 w-14 text-teal-600" aria-hidden="true" />
            <div className="mb-2 font-display text-4xl font-extrabold text-[#0F4C81] tabular-nums">
              {score} من {QUIZ_QUESTIONS.length}
            </div>
            <h2 className="mb-2 font-display text-xl font-bold text-slate-900">
              {score >= 4
                ? 'أحسنت! وعيك ممتاز بمواجهة التنمر'
                : score >= 2
                ? 'عمل طيب! خطوة رائعة نحو مدرسة آمنة'
                : 'شكرًا لمشاركتك! التعلّم يبدأ بالمحاولة'}
            </h2>
            <p className="mx-auto mb-6 max-w-md text-sm text-slate-600 sm:text-base">
              شارك هذه المعرفة مع زملائك وأسرتك، ولا تتردد في زيارة صفحات الموقع والملصقات التوعوية.
            </p>
            <button
              type="button"
              onClick={handleRestart}
              className="rounded-lg bg-[#EA580C] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[#C2410C] cursor-pointer"
            >
              إعادة الاختبار
            </button>
          </div>
        )}
      </div>

      <PageFooterNav
        prevPage={{ id: 'posters', label: 'الملصقات والأنيميشن' }}
        nextPage={{ id: 'contact', label: 'اتصل بنا' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
