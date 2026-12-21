import { useState } from 'react';
import { Shield, BookOpen, AlertCircle, PhoneCall, ExternalLink, X, FileText, Download } from 'lucide-react';
import { PageId } from '../data/siteData';
import { PageFooterNav } from '../components/PageFooterNav';

interface LegalPageProps {
  onNavigate: (page: PageId) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  const [activePdf, setActivePdf] = useState<string | null>(null);

  const penaltyTable = [
    {
      action: 'التنمر والسلوك العدواني داخل المؤسسة التربوية',
      ref: 'القانون التوجيهي للتربية الوطنية رقم 08-04 (المادة 21) وتنظيم المؤسسات',
      penalty: 'تدابير تربوية، إنذار، توبيخ، عرض على مجلس التأديب، ونقل تأديبي عند الحارّة',
      conditions: 'تطبق من طرف إدارة المدرسة ومجلس التأديب لمنع تكرار العنف والإيذاء المعنوي والبدني',
    },
    {
      action: 'الاعتداء الجسدي، العنف أو التهديد الموجه للقصر',
      ref: 'قانون العقوبات الجزائري (المادة 269 المعدلة بالقانون رقم 24-06)',
      penalty: 'عقوبات سالبة للحرية وغرامات مالية تتناسب مع جسامة العنف ونتائجه الطبية',
      conditions: 'تطبق على المعتدين (بما فيهم الراشدون أو القصر المسؤولون جزائياً حسب السن وظروف الواقعة)',
    },
    {
      action: 'التنمر الإلكتروني والاعتداء على الحياة الخاصة والتشهير',
      ref: 'قانون العقوبات الجزائري (المادة 333 مكرر 4)',
      penalty: 'الحبس وغرامات مالية مشددة في حال نشر صور أو فيديوهات أو رسائل خاصة دون موافقة أو ابتزاز',
      conditions: 'تطبق على كل من ينشر أو يهدد بنشر محتويات مسيئة أو مفبركة أو خاصة عبر الإنترنت',
    },
    {
      action: 'المسؤولية الجزائية والتدابير الخاصة بالأحداث',
      ref: 'قانون حماية الطفل رقم 15-12 (المواد 56 إلى 87)',
      penalty: 'إعفاء من المتابعة لمن دون 10 سنوات؛ تدابير حماية وتهذيب لمن هم بين 10 و13 سنة؛ إمكانية عقوبات مخففة للأحداث بين 13 و18 سنة',
      conditions: 'تراعى فيها مصلحة الطفل الفضلى وسنه والوضع النفسي والاجتماعي مع إجبارية حضور المحامي',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 max-w-3xl">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 font-display text-xs font-bold text-teal-700">
          <Shield className="h-3.5 w-3.5" aria-hidden="true" />
          <span>التشريع الجزائري وحماية الطفولة</span>
        </div>
        <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
          الإطار القانوني والعقوبات المترتبة عن التنمر المدرسي في الجزائر
        </h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          يُعتبر التنمر المدرسي والإلكتروني سلوكًا مجرّمًا ومخالفًا للتشريعات الوطنية في الجزائر. يوضح هذا القسم الإطار القانوني الشامل، المسؤولية الجزائية للأحداث، العقوبات التأديبية والقضائية، وحقوق الطفل الضحية.
        </p>
      </div>

      {/* Quick Jump Buttons to Documents */}
      <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <span className="font-display text-xs font-bold text-teal-700">المرجع التشريعي الوطني</span>
            <h2 className="mt-1 font-display text-lg font-bold text-[#0F4C81]">
              قانون حماية الطفل رقم 15-12
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              قانون مؤرخ في 28 رمضان 1436 الموافق 15 يوليو 2015 المتعلق بحماية الطفل وآليات التدخل.
            </p>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActivePdf('/assets/aistudio/A2015039_45dd53dc.pdf')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C81] px-3.5 py-2 font-display text-xs font-bold text-white hover:bg-[#1D63B8] cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>معاينة</span>
            </button>
            <a
              href="/assets/aistudio/A2015039_45dd53dc.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 font-display text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span>PDF</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <span className="font-display text-xs font-bold text-teal-700">تعديل قانون العقوبات</span>
            <h2 className="mt-1 font-display text-lg font-bold text-[#0F4C81]">
              القانون رقم 24-06 (لسنة 2024)
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              القانون المؤرخ في 28 أبريل 2024 المعدل والمتمم لقانون العقوبات وحماية الأفراد والقصر ضد الاعتداء والتشهير.
            </p>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActivePdf('/assets/aistudio/La_loi_15-12_en_arabe_54d63eef.pdf')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C81] px-3.5 py-2 font-display text-xs font-bold text-white hover:bg-[#1D63B8] cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>معاينة القانون</span>
            </button>
            <a
              href="https://www.joradp.dz/FTP/jo2024/F2024029.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 font-display text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span>رسمي JORA</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <span className="font-display text-xs font-bold text-teal-700">الدليل الأممي والدولي</span>
            <h2 className="mt-1 font-display text-lg font-bold text-[#0F4C81]">
              تقرير الأمم المتحدة للتنمر
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              دليل ممثلة الأمين العام للأمم المتحدة المعنية بالعنف ضد الأطفال حول مواجهة التنمر الرقمي.
            </p>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActivePdf('/assets/aistudio/Cyberbullying-en_fa54d6f3.pdf')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C81] px-3.5 py-2 font-display text-xs font-bold text-white hover:bg-[#1D63B8] cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>معاينة</span>
            </button>
            <a
              href="/assets/aistudio/Cyberbullying-en_fa54d6f3.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 font-display text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span>PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Legal Sections */}
      <div className="space-y-10">
        {/* Section 1: Laws */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="mb-4 font-display text-xl font-extrabold text-[#0F4C81]">
            1. النصوص القانونية الأساسية المتعلقة بالتنمر وحماية الطفل في الجزائر
          </h2>
          <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
            <p>
              يستند التصدي للتنمر المدرسي في الجزائر إلى منظومة تشريعية متكاملة تحرص على صون حقوق القصر وضمان بيئة مدرسية آمنة:
            </p>
            <ul className="list-disc space-y-2 pr-5">
              <li>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>القانون رقم 08-04 المؤرخ في 23 يناير 2008 المتضمن القانون التوجيهي للتربية الوطنية:</strong> وخاصة المادة 21 التي تنص بوضوح على منع العقوبات البدنية، الإيذاء المعنوي، وكل أشكال العنف والتنمر داخل المؤسسات التعليمية.
                  </span>
                  <a
                    href="https://www.joradp.dz/FTP/jo2008/F2008002.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2.5 py-1 font-display text-xs font-bold text-teal-700 hover:bg-teal-100"
                  >
                    <Download className="h-3 w-3" aria-hidden="true" />
                    <span>تحميل النص الرسمي (JORA)</span>
                  </a>
                </div>
              </li>
              <li>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>القانون رقم 15-12 المؤرخ في 15 يوليو 2015 المتعلق بحماية الطفل:</strong> يحدد آليات الوقاية والحماية الاجتماعية والقضائية للأطفال في خطر أو ضحايا الاعتداءات، ويؤسس "الهيئة الوطنية لحماية وترقية الطفولة" ورقمها الأخضر 1111.
                  </span>
                  <a
                    href="/assets/aistudio/A2015039_45dd53dc.pdf"
                    download
                    className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2.5 py-1 font-display text-xs font-bold text-teal-700 hover:bg-teal-100"
                  >
                    <Download className="h-3 w-3" aria-hidden="true" />
                    <span>تحميل النص الرسمي PDF</span>
                  </a>
                </div>
              </li>
              <li>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>القانون رقم 24-06 المؤرخ في 28 أبريل 2024 المعدل والمتمم لقانون العقوبات:</strong> يعزز حماية الأفراد والقصر ضد مختلف أشكال الاعتداء الجسدي واللفظي والابتزاز والمساس بالحياة الخاصة.
                  </span>
                  <a
                    href="https://www.joradp.dz/FTP/jo2024/F2024029.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2.5 py-1 font-display text-xs font-bold text-teal-700 hover:bg-teal-100"
                  >
                    <Download className="h-3 w-3" aria-hidden="true" />
                    <span>تحميل النص الرسمي (JORA)</span>
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Section 2: Administrative vs Penal */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="mb-4 font-display text-xl font-extrabold text-[#0F4C81]">
            2. العقوبات التأديبية داخل المؤسسة مقابل العقوبات القضائية
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-5">
              <h3 className="mb-2 font-display text-lg font-bold text-[#0F4C81]">التدابير التأديبية المدرسية</h3>
              <p className="text-sm leading-relaxed text-slate-700">
                تتخذها إدارة المدرسة ومجلس التأديب وفق النظام الداخلي للمؤسسة وتشمل: التنبيه، الإنذار، التوبيخ، الإحالة على المستشار التربوي، أو العرض على مجلس التأديب لاتخاذ قرارات تربوية وإدارية لمنع تكرار الإساءة.
              </p>
            </div>
            <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-5">
              <h3 className="mb-2 font-display text-lg font-bold text-[#9A3412]">العقوبات والتدابير القضائية (الأحداث)</h3>
              <p className="text-sm leading-relaxed text-slate-700">
                عندما يشكل التنمر جريمة جزائية (اعتداء جسدي خطير، ابتزاز، أو تشهير إلكتروني)، تحال القضية إلى قاضي الأحداث وقسم الأحداث لتطبيق تدابير الحماية والتهذيب أو المتابعة الجزائية طبقاً لقانون حماية الطفل.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Cyberbullying Art 333 bis 4 */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="mb-4 font-display text-xl font-extrabold text-[#0F4C81]">
            3. العقوبات المتعلقة بالتنمر الإلكتروني والتشهير
          </h2>
          <div className="space-y-3 text-slate-700 leading-relaxed text-sm sm:text-base">
            <p>
              يُعاقب قانون العقوبات الجزائري (لا سيما المادة 333 مكرر 4 وما يليها) كل من يعتدي على الحياة الخاصة للأشخاص أو ينشر صورًا أو فيديوهات أو رسائل مسيئة عبر شبكات التواصل الاجتماعي أو التطبيقات الرقمية بقصد الإضرار أو الابتزاز أو التهديد، بعقوبات سالبة للحرية وغرامات مالية مشددة، مع مضاعفة العقوبة إذا كان الضحية قاصرًا.
            </p>
          </div>
        </section>

        {/* Section 4: Minor Criminal Responsibility */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="mb-4 font-display text-xl font-extrabold text-[#0F4C81]">
            4. المسؤولية القانونية للتلميذ القاصر (حسب قانون حماية الطفل 15-12)
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-sm sm:text-base">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-display text-base font-bold text-[#0F4C81]">أقل من 10 سنوات</h3>
              <p className="mt-2 text-slate-600">
                لا يكون محل للمتابعة الجزائية نهائيًا. يتحمل الممثل الشرعي (الولي) المسؤولية المدنية عن الضرر الحاصل للغير.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-display text-base font-bold text-[#0F4C81]">من 10 إلى أقل من 13 سنة</h3>
              <p className="mt-2 text-slate-600">
                لا يخضع إلا لتدابير الحماية والتهذيب (الرعاية، المراقبة، أو التوجيه التربوي) ولا يُوضع في مؤسسة عقابية أبدًا.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-display text-base font-bold text-[#0F4C81]">من 13 إلى 18 سنة</h3>
              <p className="mt-2 text-slate-600">
                تطبق عليهم إجراءات المحاكمة الخاصة بالأحداث، مع وجوب حضور المحامي، وتُعطى الأولوية المطلقة لتدابير إعادة الإدماج والتهذيب.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Rights of Victim */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="mb-4 font-display text-xl font-extrabold text-[#0F4C81]">
            5. حقوق ضحية التنمر في التشريع الجزائري
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm sm:text-base text-slate-700">
            <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <span className="font-display font-extrabold text-teal-700">✓</span>
              <span>الحق في الحماية الفورية والأمان الجسدي والنفسي داخل المؤسسة التربوية وخارجها.</span>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <span className="font-display font-extrabold text-teal-700">✓</span>
              <span>الحق في الاستماع إليه، احترام كرامته، وحفظ سرية هويته عند التبليغ.</span>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <span className="font-display font-extrabold text-teal-700">✓</span>
              <span>الحق في الرعاية النفسية والاجتماعية عبر خلايا الإصغاء ومصالح الوسط المفتوح.</span>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <span className="font-display font-extrabold text-teal-700">✓</span>
              <span>الحق في المطالبة بالتعويض المدني عن الأضرار اللاحقة به وفقاً للقانون.</span>
            </li>
          </ul>
        </section>

        {/* Section 6: Penalty Summary Table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="mb-4 font-display text-xl font-extrabold text-[#0F4C81]">
            6. جدول توضيحي للعقوبات والإجراءات القانونية
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-900 font-display font-bold">
                  <th className="p-3.5">نوع الفعل</th>
                  <th className="p-3.5">المرجع القانوني</th>
                  <th className="p-3.5">العقوبة أو الإجراء</th>
                  <th className="p-3.5">شروط التطبيق</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {penaltyTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60">
                    <td className="p-3.5 font-bold text-[#0F4C81]">{row.action}</td>
                    <td className="p-3.5 text-slate-600">{row.ref}</td>
                    <td className="p-3.5 text-slate-800 font-semibold">{row.penalty}</td>
                    <td className="p-3.5 text-slate-600">{row.conditions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 7: Reporting Guide */}
        <section className="rounded-2xl border border-teal-200 bg-teal-50/70 p-6 sm:p-8 shadow-sm">
          <h2 className="mb-3 font-display text-xl font-extrabold text-teal-900">
            7. دليل التبليغ وطلب المساعدة في الجزائر
          </h2>
          <p className="mb-4 text-sm sm:text-base text-teal-950/90 leading-relaxed">
            إذا تعرض طفلك أو تلميذك للتنمر، يمكنك اللجوء إلى الخطوات التالية بحسب درجة خطورة الحالة:
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-4 border border-teal-200">
              <h3 className="font-display text-base font-bold text-[#0F4C81]">1. داخل المدرسة</h3>
              <p className="mt-1 text-sm text-slate-600">إبلاغ الأستاذ، مستشار التوجيه، أو مدير المؤسسة فورًا لتفعيل إجراءات الحماية والتحقيق الداخلي.</p>
            </div>
            <div className="rounded-xl bg-white p-4 border border-teal-200">
              <h3 className="font-display text-base font-bold text-[#0F4C81]">2. الرقم الأخضر الوطني</h3>
              <p className="mt-1 text-sm text-slate-600">الالاتصال بالرقم الأخضر المجاني <strong className="text-teal-700">1111</strong> التابع للهيئة الوطنية لحماية وترقية الطفولة (24سا/24سا).</p>
            </div>
            <div className="rounded-xl bg-white p-4 border border-teal-200">
              <h3 className="font-display text-base font-bold text-[#0F4C81]">3. المصالح الأمنية والقضائية</h3>
              <p className="mt-1 text-sm text-slate-600">التبليغ لدى مصالح الشرطة <strong className="text-[#0F4C81]">1548</strong> أو الدرك الوطني <strong className="text-[#0F4C81]">1055</strong>، أو إيداع شكوى لدى وكيل الجمهورية.</p>
            </div>
          </div>
        </section>
      </div>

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
                <span className="font-display text-xs font-bold text-teal-700">وثيقة رسمية</span>
                <h3 id="modal-title" className="font-display text-lg font-extrabold text-[#0F4C81]">
                  معاينة المستند القانوني أو التقرير الأممي
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={activePdf}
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
                src={activePdf}
                title="معاينة المستند"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      <PageFooterNav
        prevPage={{ id: 'administration', label: 'فضاء الإدارة' }}
        nextPage={{ id: 'posters', label: 'الملصقات والأنيميشن' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
