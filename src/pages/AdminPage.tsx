import { useState } from 'react';
import { FileText, Download, ExternalLink, X } from 'lucide-react';
import { PageId } from '../data/siteData';
import { PageFooterNav } from '../components/PageFooterNav';

interface AdminPageProps {
  onNavigate: (page: PageId) => void;
}

interface OfficialArticle {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  pdfPath: string;
  badge: string;
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const [activePdf, setActivePdf] = useState<OfficialArticle | null>(null);

  const protocolSteps = [
    {
      num: '01',
      title: 'الاستماع المنفصل والموضوعي للوقائع',
      desc: 'الاستماع إلى الضحية، ثم المعتدي، ثم الشهود بشكل منفصل تماماً لتفادي الضغط أو تزييف الحقائق، وتدوين كل التفاصيل بدقة.',
    },
    {
      num: '02',
      title: 'حماية الضحية وتوفير الأمان الفوري',
      desc: 'إبعاد الضحية عن أي احتكاك محتمل بالمعتدي، وتعيين مرافق تربوي أو أستاذ موثوق لضمان طمأنينتها وسلامتها طوال اليوم المدرسي.',
    },
    {
      num: '03',
      title: 'تحذير صارم: لا توجد «وساطة» بين الضحية والمتنمر',
      desc: 'تجنب بتاتاً جمع الضحية والمعتدي في جلسة مواجهة أو وساطة مباشرة؛ فهذا يعرض الضحية لصدمة إضافية ويخيفها.',
    },
    {
      num: '04',
      title: 'عدم إجبار الضحية على «المصالحة القسرية»',
      desc: 'لا تطالب الضحية بمصافحة المتنمر أو مسامحته علناً تحت ضغط الإدارة؛ المصالحة الحقيقية تأتي لاحقاً بعد تقويم السلوك لا قبل ضمان الأمان.',
    },
    {
      num: '05',
      title: 'التوثيق الشامل وإشراك الأولياء',
      desc: 'تدوين الوقائع في سجل المؤسسة، إخطار أولياء الطرفين بشكل رسمي، وفتح قنوات تواصل واضحة ومستمرة مع الأسرة.',
    },
    {
      num: '06',
      title: 'العقوبة وحدها لا تكفي: خطة تربوية ومرافقة',
      desc: 'الإجراء التأديبي أو العقوبة وحدها لا تحل المشكلة؛ يجب إقرانها بخطة تقويم سلوكي، توجيه نفسي، ومتابعة دورية لتعديل السلوك العدواني.',
    },
    {
      num: '07',
      title: 'التوجيه متعدد الأطراف والجهات المختصة',
      desc: 'عند الحاجة، إحالة الحالة إلى مستشار التوجيه والإرشاد المدرسي، الأخصائي النفسي المدرسي، أو مصالح الوسط المفتوح وحماية الطفولة.',
    },
  ];

  const officialArticles: OfficialArticle[] = [
    {
      id: 'law-15-12',
      title: 'قانون حماية الطفل رقم 15-12 (الجزائر)',
      subtitle: 'قانون مؤرخ في 28 رمضان عام 1436 الموافق 15 يوليو سنة 2015 يتعلق بحماية الطفل (الهيئة الوطنية لحماية وترقية الطفولة)',
      description:
        'مرجع تشريعي رسمي شامل يحدد القواعد والآليات القانونية لحماية الأطفال في خطر، حماية الأطفال ضحايا الجرائم، والتدابير الوقائية والقضائية في الجزائر.',
      pdfPath: '/assets/aistudio/La_loi_15-12_en_arabe_54d63eef.pdf',
      badge: 'تشريع وطني رسمي',
    },
    {
      id: 'un-cyberbullying',
      title: 'تقرير الأمم المتحدة: إنهاء التنمر الإلكتروني معًا',
      subtitle: 'Ending Cyberbullying Together! - UN Special Representative on Violence Against Children Report',
      description:
        'دليلي أممي رسمي يوضح مخاطر التنمر الإلكتروني، دور الذكاء الاصطناعي، استجابة الدول وصانعي القرار، وكيفية حماية الأطفال في الفضاء الرقمي.',
      pdfPath: '/assets/aistudio/Cyberbullying-en_fa54d6f3.pdf',
      badge: 'تقرير أممي دولي',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-sm font-bold text-teal-700">المؤسسة التربوية والطاقم الإداري</p>
        <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
          فضاء الإدارة والأساتذة
        </h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          يمثل مدير المؤسسة والأساتذة ومستشار التوجيه والإرشاد المدرسي الركيزة الأساسية لترسيخ مناخ مدرسي آمن ومستقر يحمي جميع التلاميذ في المدرسة الجزائرية.
        </p>
      </div>

      {/* Protocol steps */}
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {protocolSteps.map((step) => (
          <div key={step.num} className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0F4C81] font-display text-base font-extrabold text-white tabular-nums">
              {step.num}
            </div>
            <div>
              <h2 className="mb-1.5 font-display text-lg font-bold text-[#0F4C81]">{step.title}</h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* For Teachers: 10 minutes to act */}
      <div className="mb-12 rounded-2xl border border-teal-200 bg-teal-50 p-6 sm:p-8">
        <h2 className="mb-3 font-display text-xl font-extrabold text-teal-950">
          ⏱️ للأساتذة: «10 دقائق للتدخل السريع» داخل القسم أو الساحة
        </h2>
        <p className="mb-4 text-sm text-teal-900 leading-relaxed">
          عند ملاحظتك لتنمر أو سخرية بين التلاميذ، يمكنك اتباع هذه الخطوات الـ 4 خلال دقائق معدودة:
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          <div className="rounded-xl bg-white p-4 shadow-xs border border-teal-100">
            <span className="font-bold text-teal-700 block mb-1">1. أوقف السلوك فوراً</span>
            <p className="text-xs text-slate-600">تدخل بحزم بصوت هادئ وقل: «هذا السلوك غير مقبول في قسمنا نهائياً».</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-xs border border-teal-100">
            <span className="font-bold text-teal-700 block mb-1">2. افصل الطرفين</span>
            <p className="text-xs text-slate-600">وجّه المتنمر لمكان آخر واهتم بالضحية وطمأنها بأنها في أمان تام.</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-xs border border-teal-100">
            <span className="font-bold text-teal-700 block mb-1">3. ذكّر بالقواعد</span>
            <p className="text-xs text-slate-600">ذكّر باقي التلاميذ بميثاق القسم والاحترام المتبادل ورفض السخرية.</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-xs border border-teal-100">
            <span className="font-bold text-teal-700 block mb-1">4. أبلغ الإدارة</span>
            <p className="text-xs text-slate-600">سجّل الواقعة وأبلغ مستشار التوجيه أو الإدارة لفتح متابعة تربوية.</p>
          </div>
        </div>
      </div>

      {/* Official Articles / PDF Documents Section */}
      <section aria-labelledby="official-docs-heading" className="mb-12">
        <div className="mb-6">
          <p className="text-sm font-bold text-teal-700">المرجعيات القانونية والدولية</p>
          <h2 id="official-docs-heading" className="font-display text-2xl font-extrabold text-[#0F4C81]">
            الوثائق والتشريعات الرسمية المدرجة في الإدارة
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            يمكن للإدارة والتربويين الاطلاع المباشر على قانون حماية الطفل الجزائري وتقرير الأمم المتحدة حول التنمر الإلكتروني وتحميلهما.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {officialArticles.map((art) => (
            <div key={art.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <span className="inline-block rounded-full bg-teal-50 px-3 py-1 font-display text-xs font-bold text-teal-700 mb-3">
                  {art.badge}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0F4C81]">{art.title}</h3>
                <p className="mt-1 text-xs font-semibold text-slate-500">{art.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{art.description}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setActivePdf(art)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C81] px-4 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-[#1D63B8] cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>معاينة المستند</span>
                </button>

                <a
                  href={art.pdfPath}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-display text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <Download className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                  <span>تحميل PDF</span>
                </a>

                <a
                  href={art.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="فتح في نافذة جديدة"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-sky-50"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PDF Modal Viewer */}
      {activePdf && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm"
        >
          <div className="relative flex h-[88vh] w-full max-w-4xl flex-col rounded-2xl bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
              <div>
                <span className="font-display text-xs font-bold text-teal-700">{activePdf.badge}</span>
                <h3 id="modal-title" className="font-display text-lg font-extrabold text-[#0F4C81]">
                  {activePdf.title}
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={activePdf.pdfPath}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-3.5 py-2 font-display text-xs font-bold text-white hover:bg-[#C2410C]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>تحميل</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActivePdf(null)}
                  aria-label="إغلاق المعاينة"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100">
              <iframe
                src={activePdf.pdfPath}
                title={activePdf.title}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-sky-50 p-6">
        <div>
          <h2 className="font-display text-lg font-extrabold text-[#0F4C81]">
            ملصقات جاهزة للتعليق في المؤسسات التربوية
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            يمكن للإدارة والأساتذة تحميل الملصقات التوعوية من معرض الملصقات واستخدامها في الحملات المدرسية.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('posters')}
          className="rounded-lg bg-[#EA580C] px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-[#C2410C] cursor-pointer"
        >
          تصفّح وحمّل الملصقات
        </button>
      </div>

      <PageFooterNav
        prevPage={{ id: 'bullies', label: 'المتنمرون' }}
        nextPage={{ id: 'posters', label: 'الملصقات والأنيميشن' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
