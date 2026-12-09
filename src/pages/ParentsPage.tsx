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
                2. سجّل الوقائع وتواصل مع المدرسة
              </h2>
              <p className="text-sm text-slate-600">
                دوّن التواريخ والمواقف (واحفظ لقطات الشاشة في التنمر الإلكتروني)، ثم تواصل بهدوء مع الإدارة والأستاذ لإيجاد حل تربوي مشترك.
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

      {/* Phrases Comparison */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
          <h2 className="mb-3 font-display text-lg font-extrabold text-teal-900">
            عبارات مطمئنة يُنصح بقولها لطفلك
          </h2>
          <ul className="list-disc space-y-2 pr-5 text-sm font-medium text-teal-950 sm:text-base">
            <li>«شكرًا لأنك أخبرتني، أنا فخور بشجاعتك وثقتك بي.»</li>
            <li>«أنت لست وحدك، وسنتعاون مع المدرسة لحمايتك.»</li>
            <li>«ما حدث ليس خطأك أبدًا، ومن حقك أن تشعر بالأمان.»</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
          <h2 className="mb-3 font-display text-lg font-extrabold text-orange-900">
            مواقف وعبارات يُفضّل تجنّبها
          </h2>
          <ul className="list-disc space-y-2 pr-5 text-sm font-medium text-orange-950 sm:text-base">
            <li>«لماذا لم تضربه أو ترد عليه بالمثل؟» (يزيد الأذى والمشكلات).</li>
            <li>«الموضوع بسيط، لا تهتم له.» (يُشعر الطفل بالإهمال والعزلة).</li>
            <li>الذهاب لمواجهة تلاميذ آخرين أو توبيخهم مباشرة في محيط المدرسة.</li>
          </ul>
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
