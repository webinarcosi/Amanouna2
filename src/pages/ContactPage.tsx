import { FormEvent, useState } from 'react';
import { PageId } from '../data/siteData';
import { PageFooterNav } from '../components/PageFooterNav';
import { EmergencyNumbersSection } from '../components/EmergencyNumbersSection';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [role, setRole] = useState('');
  const [wilaya, setWilaya] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    setRole('');
    setWilaya('');
    setTopic('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-sm font-bold text-teal-700">التواصل التوعوي والمؤسساتي</p>
        <h1 className="mb-3 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
          اتصل بنا
        </h1>
        <p className="text-base text-slate-600">
          نرحّب بآراء واقتراحات الأولياء والأساتذة والإدارات المدرسية لتطوير مبادرات التوعية ضد التنمر المدرسي.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div className="mb-6 rounded-xl border border-blue-200 bg-sky-50 p-4 text-sm font-semibold text-[#0F4C81]">
            حماية الخصوصية أولويتنا: جميع الحقول التالية اختيارية، ولا نجمع أي بيانات شخصية تخص الأطفال. يُرجى عدم إدراج أسماء تلاميذ أو معلومات خاصة.
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-role" className="font-display text-sm font-bold text-slate-800">
                الصفة (اختياري)
              </label>
              <select
                id="contact-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
              >
                <option value="">اختر الصفة</option>
                <option value="ولي أمر">ولي أمر</option>
                <option value="أستاذ أو مربي">أستاذ أو مربي</option>
                <option value="إدارة مدرسية أو مستشار توجيه">إدارة مدرسية أو مستشار توجيه</option>
                <option value="مهتم بالتوعية">مهتم بالتوعية</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-wilaya" className="font-display text-sm font-bold text-slate-800">
                الولاية أو المؤسسة (اختياري)
              </label>
              <input
                id="contact-wilaya"
                type="text"
                value={wilaya}
                onChange={(e) => setWilaya(e.target.value)}
                placeholder="مثال: ولاية قسنطينة / متوسطة..."
                className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="contact-topic" className="font-display text-sm font-bold text-slate-800">
                الموضوع (اختياري)
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
              >
                <option value="">اختر الموضوع</option>
                <option value="اقتراح نشاط توعوي">اقتراح نشاط توعوي</option>
                <option value="استفسار تربوي عام">استفسار تربوي عام</option>
                <option value="طلب ملصقات مدرسية">مقترح حول الملصقات والعروض</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="contact-message" className="font-display text-sm font-bold text-slate-800">
                الرسالة أو المقترح (اختياري)
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="شاركنا فكرتك التربوية دون ذكر أسماء شخصية..."
                className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="rounded-lg bg-[#EA580C] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[#C2410C] cursor-pointer"
              >
                إرسال الرسالة التوعوية
              </button>
            </div>
          </form>

          {submitted && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900"
            >
              شكرًا لتفاعلك الإيجابي! تم تأكيد رسالتك التوعوية محليًا داخل المتصفح دون إرسال أو حفظ أي بيانات شخصية عبر الإنترنت. للحالات المدرسية العاجلة يُرجى التوجه مباشرة إلى إدارة المؤسسة أو مستشار التوجيه.
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
          <h2 className="mb-3 font-display text-lg font-extrabold text-[#0F4C81]">
            التبليغ الآمن عند وجود حالة فعلية
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            هذا الموقع منصة توعوية إرشادية ثابتة. إذا كان هناك تلميذ يتعرّض لأذى حاليًا، فإن التدخل الأسرع والأكثر أمانًا يتم عبر:
          </p>
          <ul className="list-disc space-y-2 pr-5 text-sm text-slate-700">
            <li>التوجه مباشرة إلى إدارة المؤسسة التربوية أو مستشار التوجيه المدرسي.</li>
            <li>التنسيق الهادئ بين الأسرة والأساتذة لحماية التلميذ المتضرر.</li>
            <li>تشجيع التلميذ على التحدث مع بالغ موثوق وعدم كتمان الأمر.</li>
          </ul>
        </div>
      </div>

      <EmergencyNumbersSection />

      <PageFooterNav
        prevPage={{ id: 'quiz', label: 'اختبر معلوماتك' }}
        nextPage={{ id: 'home', label: 'الرئيسية' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
