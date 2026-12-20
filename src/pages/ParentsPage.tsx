import { motion } from 'motion/react';
import { PageId } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PageFooterNav } from '../components/PageFooterNav';

interface ParentsPageProps {
  onNavigate: (page: PageId) => void;
}

export function ParentsPage({ onNavigate }: ParentsPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mb-2 text-sm font-bold text-teal-700">الأسرة السند الأول</p>
          <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
            فضاء الأولياء: كيف ترافق طفلك وتحميه؟
          </h1>
          <p className="mb-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            عندما يشعر الطفل بأن والديه يستمعان إليه بهدوء دون غضب أو لوم، تزداد ثقته في البوح مبكرًا، مما يسهل حل المشكلة بالتعاون مع المدرسة.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-2 font-display text-base font-bold text-[#0F4C81]">
                1. استمع بهدوء دون مقاطعة
              </h2>
              <p className="text-sm text-slate-600">
                دع طفلك يشرح مشاعره بحرية، وأكّد له أن التبليغ تصرف ذكي وشجاع وأنك تقف بجانبه دائمًا.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-2 font-display text-base font-bold text-[#0F4C81]">
                2. تواصل كتابياً مع المدرسة
              </h2>
              <p className="text-sm text-slate-600">
                دوّن الوقائع، تواصل بطلب رسمي مع الإدارة ومستشار التوجيه، واطلب خطة حماية ومتابعة واضحة.
              </p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5"
        >
          <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-teal-100 bg-white p-3 shadow-sm">
            <ResilientImage
              src="/src/assets/images/poster_family_school_bridge_1796844006176.jpg"
              alt="ملصق توعوي لتعاون الأولياء والأستاذة مع التلميذة في المدرسة الجزائرية"
              fallbackTitle="الأسرة والمدرسة يدًا بيد"
              className="aspect-[3/4] w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* Warning Signs for Parents */}
      <div className="mb-12 rounded-2xl border border-amber-200 bg-amber-50/60 p-6 sm:p-8">
        <h2 className="mb-3 font-display text-xl font-extrabold text-amber-950">
          ⚠️ العلامات التحذيرية لمعاناة الطفل (ما يجب أن تلاحظه)
        </h2>
        <p className="mb-5 text-sm text-slate-700">
          قد لا يبوح الطفل مباشرة بتعرضه للتنمر. راقب هذه المؤشرات الجسدية والنفسية والدراسية:
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-4 shadow-xs border border-amber-200">
            <h3 className="font-bold text-amber-900 mb-1">الرفض المدرسي</h3>
            <p className="text-xs text-slate-600">اختلاق أعذار متكررة للبقاء في البيت وتجنب الذهاب للمدرسة.</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-xs border border-amber-200">
            <h3 className="font-bold text-amber-900 mb-1">الآلام الجسدية (الصومات)</h3>
            <p className="text-xs text-slate-600">شكوى متكررة صباحاً من الصداع، ألم البطن، أو الغثيان دون سبب طبي.</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-xs border border-amber-200">
            <h3 className="font-bold text-amber-900 mb-1">العزلة وتقلب المزاج</h3>
            <p className="text-xs text-slate-600">الانطواء، فقدان الشغف بالهوايات، البكاء المفاجئ، أو الغضب الشديد.</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-xs border border-amber-200">
            <h3 className="font-bold text-amber-900 mb-1">اضطرابات النوم والشهية</h3>
            <p className="text-xs text-slate-600">الأرق، الكوابيس الليلية، أو التغير المفاجئ في الوزن والشهية.</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-xs border border-amber-200 lg:col-span-2">
            <h3 className="font-bold text-red-700 mb-1">🚨 حالات الطوارئ النفسية والخطرة</h3>
            <p className="text-xs text-slate-700">
              إذا لاحظت علامات إيذاء للنفس أو تلميحات بأفكار انتحارية: <strong>لا تترك الطفل وحيداً أبداً</strong>، واطلب التدخل الطبي والنفسي العاجل فوراً.
            </p>
          </div>
        </div>
      </div>

      {/* Do's and Don'ts */}
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
          <h2 className="mb-3 font-display text-lg font-extrabold text-teal-900">
            ✅ ما يجب فعله كولي أمر
          </h2>
          <ul className="list-disc space-y-2 pr-5 text-sm font-medium text-teal-950">
            <li>الاستماع بعمق وهدوء دون إشعار الطفل بأنه الملوم.</li>
            <li>توثيق الأدلة والرسائل الرقمية (في التنمر الإلكتروني).</li>
            <li>التواصل الرسمي كتابياً مع إدارة المدرسة ومستشار التوجيه.</li>
            <li>طلب خطة واضحة للحماية والمتابعة داخل المؤسسة التربوية.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
          <h2 className="mb-3 font-display text-lg font-extrabold text-orange-900">
            ❌ ما يجب تجنّبه تماماً
          </h2>
          <ul className="list-disc space-y-2 pr-5 text-sm font-medium text-orange-950">
            <li>التقليل من شأن المشكلة أو قول «مجرد مزحة».</li>
            <li>الطلب من الطفل «أن يضرب أو يدافع عن نفسه بالقوة».</li>
            <li>الذهاب لمواجهة التلميذ الآخر أو أوليائه بشكل انفرادي في الشارع أو المدرسة.</li>
            <li>النشر عن المشكلة في شبكات التواصل الاجتماعي دون تنسيق مع الجهات المختصة.</li>
          </ul>
        </div>
      </div>

      {/* Child Profiles Sheets */}
      <div className="mb-10 space-y-6">
        <h2 className="font-display text-2xl font-extrabold text-[#0F4C81]">
          ملفات إرشادية حسب وضعية طفلك
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="mb-2 font-display text-lg font-bold text-teal-700">1. ابني ضحية للتنمر</h3>
            <p className="text-xs leading-relaxed text-slate-600">
              طمئنه بأنه لست مسؤولاً، امنحه الأمان التام، ولا تطلب منه المواجهة الفردية. رافق الإدارة المدرسية واطلب تفعيل آليات حماية الوسط المفتوح إن لزم الأمر.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="mb-2 font-display text-lg font-bold text-orange-600">2. ابني شاهد على التنمر</h3>
            <p className="text-xs leading-relaxed text-slate-600">
              امتدح شهامته وشجاعته عندما يخبرك بالأمر. درّبه على عدم المشاركة في السخرية ومساندة الزميل المتضرر دون تعريض نفسه للخطر.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="mb-2 font-display text-lg font-bold text-sky-700">3. ابني قام بالتنمر</h3>
            <p className="text-xs leading-relaxed text-slate-600">
              تجنب الوصم أو النعوت القاسية. ركز على تقويم السلوك، فهم الأسباب الكامنة وراء العدوان، تعليم التعاطف، والالتزام بالإصلاح والاعتذار دون إهانة.
            </p>
          </div>
        </div>
      </div>

      <PageFooterNav
        prevPage={{ id: 'students', label: 'فضاء التلاميذ' }}
        nextPage={{ id: 'bullies', label: 'المتنمرون' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
