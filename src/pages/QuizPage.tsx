import { useState } from 'react';
import { Award, CheckCircle2, ShieldAlert, AlertTriangle, PhoneCall, HelpCircle } from 'lucide-react';
import { PageId, QUIZ_QUESTIONS } from '../data/siteData';
import { ASSESSMENT_QUESTIONS } from '../data/selfAssessmentData';
import { PageFooterNav } from '../components/PageFooterNav';

interface QuizPageProps {
  onNavigate: (page: PageId) => void;
}

export function QuizPage({ onNavigate }: QuizPageProps) {
  const [mode, setMode] = useState<'assessment' | 'general'>('assessment');

  // Assessment state
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [assessmentSubmitted, setAssessmentSubmitted] = useState(false);

  // General quiz state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleAnswerChange = (questionId: number, val: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: val }));
  };

  const calculateTotalScore = () => {
    return Object.values(answers).reduce((acc, curr) => acc + curr, 0);
  };

  const handleSubmitAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    setAssessmentSubmitted(true);
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  const totalScore = calculateTotalScore();

  // Interpretation level
  const getLevelInfo = (scoreVal: number) => {
    if (scoreVal <= 10) {
      return {
        level: 1,
        title: 'النطاق 1: لا يوجد تنمر (نزاعات عادية)',
        color: 'border-emerald-200 bg-emerald-50 text-emerald-900',
        badgeBg: 'bg-emerald-600 text-white',
        text: 'أنت تعيش أحياناً خلافات أو سوء فهم عابر مع زملائك، وهي أمور عادية في الحياة المدرسية ولا تعتبر تنمراً. إذا ضايقك أمر ما، فتحدث عنه بهدوء.',
      };
    } else if (scoreVal <= 25) {
      return {
        level: 2,
        title: 'النطاق 2: مواقف مسيئة تحتاج مراقبة وتدخل مبكر',
        color: 'border-amber-200 bg-amber-50 text-amber-950',
        badgeBg: 'bg-amber-600 text-white',
        text: 'أنت تواجه أحياناً تصرفات مزعجة أو مضايقات تتكرر. لا تتجاهل مشاعرك؛ تحدث مع أستاذك أو مستشار التوجيه أو والديك لوقفها قبل أن تتطور.',
      };
    } else if (scoreVal <= 50) {
      return {
        level: 3,
        title: 'النطاق 3: تنمر مدرسي محتمل (يجب التحرك)',
        color: 'border-orange-200 bg-orange-50 text-orange-950',
        badgeBg: 'bg-orange-600 text-white',
        text: 'العلامات تشير إلى وجود تنمر مدرسي متكرر ومقصود يسبب لك إزعاجاً وقلقاً. تذكّر جيداً: أنت لست مسؤولاً عما يحدُث، ومن حقك الحصول على الحماية الفورية.',
      };
    } else {
      return {
        level: 4,
        title: 'النطاق 4: تنمر خطير وشديد (حالة طارئة تتطلب التدخل الفوري)',
        color: 'border-red-200 bg-red-50 text-red-950',
        badgeBg: 'bg-red-600 text-white',
        text: 'أنت تعاني من ضغط شديد وأذى مستمر يؤثر على صحتك وسلامتك النفسية. يجب عليك إخبار الكبار فوراً والاتصال بالرقم الأخضر 1111 للحصول على المساعدة العاجلة.',
      };
    }
  };

  const levelInfo = getLevelInfo(totalScore);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-bold text-teal-700">أدوات تفاعلية وتقييم ذاتي</p>
        <h1 className="mb-3 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
          فضاء الاختبارات والتقييم الذاتي للتنمر المدرسي
        </h1>
        <p className="text-base text-slate-600">
          اختر بين استبيان التقييم الذاتي الشامل («ما أعيشه في المدرسة») أو اختبار المعلومات العامة.
        </p>

        {/* Mode Switcher */}
        <div className="mt-6 inline-flex rounded-xl bg-slate-200 p-1.5" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'assessment'}
            onClick={() => setMode('assessment')}
            className={`rounded-lg px-5 py-2.5 font-display text-sm font-bold transition-colors cursor-pointer ${
              mode === 'assessment' ? 'bg-[#0F4C81] text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            📋 استبيان التقييم الذاتي («ما أعيشه في المدرسة»)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'general'}
            onClick={() => setMode('general')}
            className={`rounded-lg px-5 py-2.5 font-display text-sm font-bold transition-colors cursor-pointer ${
              mode === 'general' ? 'bg-[#0F4C81] text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            ❓ اختبار المعرفة العامة (5 أسئلة)
          </button>
        </div>
      </div>

      {mode === 'assessment' ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-6 rounded-xl border border-teal-200 bg-teal-50 p-5 text-sm text-teal-950">
            <h2 className="font-display font-bold text-teal-900 mb-1">تعليمات الاستبيان السرّي:</h2>
            <p className="leading-relaxed">
              هذا الاستبيان مخصص لك لتكتشف بنفسك ما إذا كان ما تعيشه يعتبر تنمراً. أجب بصدق عن الأسئلة أدناه. إجاباتك سرية تماماً ولا توجد إجابة صحيحة أو خاطئة. (تذكّر: الضحية لا ذنب لها أبدًا).
            </p>
          </div>

          {!assessmentSubmitted ? (
            <form onSubmit={handleSubmitAssessment} className="space-y-6">
              {ASSESSMENT_QUESTIONS.map((q, idx) => (
                <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                  <div className="mb-2 flex items-center justify-between text-xs font-bold text-teal-700">
                    <span>السؤال {idx + 1} من {ASSESSMENT_QUESTIONS.length}</span>
                    <span className="rounded bg-teal-100 px-2 py-0.5">{q.section}</span>
                  </div>
                  <p className="mb-3 font-display text-sm font-bold text-slate-900 sm:text-base">
                    {q.question}
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {[
                      { val: 0, label: 'أبداً (0)' },
                      { val: 1, label: 'نادراً (1)' },
                      { val: 2, label: 'أحياناً (2)' },
                      { val: 3, label: 'غالباً (3)' },
                      { val: 4, label: 'دائماً (4)' },
                    ].map((opt) => (
                      <label
                        key={opt.val}
                        className={`flex cursor-pointer items-center justify-center rounded-lg border p-2.5 text-center text-xs font-bold transition-colors ${
                          answers[q.id] === opt.val
                            ? 'border-[#0F4C81] bg-[#0F4C81] text-white shadow-xs'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-sky-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          value={opt.val}
                          required
                          checked={answers[q.id] === opt.val}
                          onChange={() => handleAnswerChange(q.id, opt.val)}
                          className="sr-only"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="rounded-lg bg-[#EA580C] px-8 py-3 font-display text-base font-bold text-white hover:bg-[#C2410C] cursor-pointer shadow-md"
                >
                  احسب النتيجة واعرض التفسير
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div className={`rounded-2xl border-2 p-6 text-center ${levelInfo.color}`}>
                <span className={`inline-block mb-3 rounded-full px-4 py-1 font-display text-xs font-extrabold ${levelInfo.badgeBg}`}>
                  النتيجة الإجمالية: {totalScore} / 92 نقطة
                </span>
                <h3 className="mb-3 font-display text-2xl font-black">{levelInfo.title}</h3>
                <p className="text-base leading-relaxed font-medium">{levelInfo.text}</p>
              </div>

              {/* Action and Resources */}
              <div className="rounded-xl border border-sky-200 bg-sky-50 p-6 space-y-4">
                <h4 className="font-display text-lg font-bold text-[#0F4C81] flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-teal-700" />
                  <span>خطواتك العملية الآن (ماذا تفعل؟)</span>
                </h4>
                <ul className="list-disc space-y-2 pr-5 text-sm text-slate-700">
                  <li><strong>لا تحتفظ بالأمر وحدك:</strong> تحدث فوراً مع أستاذ ترتاح له، مستشار التوجيه المدرسي (CPE)، أو مدير المؤسسة.</li>
                  <li><strong>الرقم الأخضر المجاني 1111:</strong> يمكنك الاتصال بالهيئة الوطنية لحماية وترقية الطفولة للحصول على استشارة ومرافقة فورية.</li>
                  <li><strong>الأرقام الأمنية:</strong> في حال الخطر الداهم، اتصل بالشرطة (1548) أو الدرك الوطني (1055).</li>
                </ul>
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAssessmentSubmitted(false);
                    setAnswers({});
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="rounded-lg bg-[#EA580C] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[#C2410C] cursor-pointer"
                >
                  إعادة إجراء الاستبيان
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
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
                      onClick={() => {
                        if (selectedIdx !== null) return;
                        setSelectedIdx(idx);
                        if (idx === currentQuestion.correctIndex) {
                          setScore((s) => s + 1);
                        }
                      }}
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
                    </button>
                  );
                })}
              </div>

              {selectedIdx !== null && (
                <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-900">
                  {currentQuestion.explanation}
                </div>
              )}

              {selectedIdx !== null && (
                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (currentIdx < QUIZ_QUESTIONS.length - 1) {
                        setCurrentIdx((i) => i + 1);
                        setSelectedIdx(null);
                      } else {
                        setFinished(true);
                      }
                    }}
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
                {score >= 4 ? 'أحسنت! وعيك ممتاز بمواجهة التنمر' : 'عمل طيب! خطوة رائعة نحو مدرسة آمنة'}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setCurrentIdx(0);
                  setSelectedIdx(null);
                  setScore(0);
                  setFinished(false);
                }}
                className="rounded-lg bg-[#EA580C] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[#C2410C] cursor-pointer"
              >
                إعادة الاختبار
              </button>
            </div>
          )}
        </div>
      )}

      <PageFooterNav
        prevPage={{ id: 'posters', label: 'الملصقات والأنيميشن' }}
        nextPage={{ id: 'contact', label: 'اتصل بنا' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
