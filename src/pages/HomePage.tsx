import { motion } from 'motion/react';
import { NAV_ITEMS, PageId } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PageFooterNav } from '../components/PageFooterNav';
import { EmergencyNumbersSection } from '../components/EmergencyNumbersSection';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-sky-50 to-slate-50 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="mb-3 text-sm font-bold text-teal-700">
                مبادرة توعوية وتربوية · المدرسة الجزائرية الآمنة
              </p>
              <h1 className="mb-4 font-display text-3xl font-extrabold leading-tight text-[#0F4C81] sm:text-4xl lg:text-5xl">
                معًا ضد التنمر المدرسي في الجزائر
              </h1>
              <p className="mb-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                المدرسة فضاء للتعلّم والصداقة والطمأنينة. تهدف هذه المنصة متعددة الصفحات إلى التوعية بمخاطر التنمر المدرسي، حماية الضحايا، مرافقة الأولياء والأساتذة، وتقديم ملصقات وعروض متحركة تربوية لدعم البيئة المدرسية.
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('posters')}
                  className="rounded-lg bg-[#EA580C] px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-[#C2410C] cursor-pointer"
                >
                  استكشف الملصقات والأنيميشن
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('students')}
                  className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-display text-sm font-bold text-[#0F4C81] transition-colors hover:bg-sky-50 cursor-pointer"
                >
                  دخول فضاء التلاميذ
                </button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center"
            >
              <div className="relative overflow-hidden rounded-[40%_60%_50%_50%/50%_40%_60%_50%] border-4 border-teal-300/80 bg-gradient-to-tr from-teal-100 to-sky-100 p-3 shadow-2xl hover:scale-105 transition-all duration-300 [mask-image:radial-gradient(ellipse_at_center,black_75%,transparent_100%)]">
                <ResilientImage
                  src="/assets/aistudio/__________________________________89dddba6.png"
                  alt="ملصق توعوي رسمي: معًا ضد التنمر المدرسي في الجزائر"
                  fallbackTitle="معًا ضد التنمر المدرسي"
                  className="aspect-[3/4] w-full rounded-[35%_55%_45%_45%/45%_35%_55%_45%] object-cover"
                />
              </div>
              <div className="relative overflow-hidden rounded-[50%_40%_50%_60%/40%_60%_40%_50%] border-4 border-orange-300/80 bg-gradient-to-tr from-orange-100 to-amber-100 p-3 shadow-2xl hover:scale-105 transition-all duration-300 sm:mt-8 [mask-image:radial-gradient(ellipse_at_center,black_75%,transparent_100%)]">
                <ResilientImage
                  src="/assets/aistudio/p2_3ad4894d.png"
                  alt="ملصق توعوي رسمي: التنمر المدرسي جرح في القلب"
                  fallbackTitle="التنمر المدرسي جرح في القلب"
                  className="aspect-[3/4] w-full rounded-[45%_35%_55%_45%/35%_55%_45%_55%] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fiche informative sur le harcèlement scolaire */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <article
          aria-labelledby="bullying-fiche-title"
          className="mb-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          {/* Fiche Header */}
          <div className="border-b border-slate-200 bg-sky-50/70 px-6 py-6 sm:px-8">
            <p className="mb-1.5 text-sm font-bold text-teal-700">
              بطاقة تعريفية تربوية · دليل مبسّط للتلاميذ والأولياء والأساتذة
            </p>
            <h2
              id="bullying-fiche-title"
              className="font-display text-2xl font-extrabold text-[#0F4C81] sm:text-3xl"
            >
              بطاقة حول التنمر المدرسي: التعريف، الأنواع، وكيفية التمييز
            </h2>
          </div>

          <div className="divide-y divide-slate-200 px-6 sm:px-8">
            {/* Row 1: Définition + Différence avec un conflit passager */}
            <div className="grid grid-cols-1 gap-8 py-7 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="mb-2 font-display text-lg font-bold text-slate-900">
                  ما هو التنمر المدرسي؟
                </h3>
                <p className="text-base leading-relaxed text-slate-600">
                  التنمر المدرسي هو سلوك عدواني متعمّد ومتكرر يصدر عن تلميذ أو مجموعة من التلاميذ تجاه تلميذ آخر، داخل المؤسسة التربوية أو في محيطها أو عبر الإنترنت، بقصد إلحاق الأذى الجسدي أو النفسي أو الاجتماعي به. وهو يختلف تمامًا عن الخلاف العابر بين الزملاء الذي يحدث مرة واحدة ويُحل بالاعتذار والحوار.
                </p>
              </div>
              <div className="lg:col-span-5">
                <h3 className="mb-2 font-display text-lg font-bold text-teal-800">
                  العناصر الثلاثة المميّزة للتنمر
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  <li>
                    <strong className="text-[#0F4C81]">01. القصد المتعمّد:</strong> تصرّف مقصود لإيلام الزميل أو إحراجه وليس خطأً غير مقصود.
                  </li>
                  <li>
                    <strong className="text-[#0F4C81]">02. التكرار والاستمرار:</strong> يتكرر السلوك بمرور الوقت مما يسبّب قلقًا دائمًا للتلميذ.
                  </li>
                  <li>
                    <strong className="text-[#0F4C81]">03. اختلال توازن القوة:</strong> استغلال تفوّق جسدي أو عددي أو إلكتروني ضد من يصعب عليه الدفاع عن نفسه.
                  </li>
                </ul>
              </div>
            </div>

            {/* Row 2: Les 5 types de harcèlement */}
            <div className="py-7">
              <h3 className="mb-4 font-display text-lg font-bold text-slate-900">
                الأنواع الخمسة للتنمر المدرسي
              </h3>
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
                <div>
                  <h4 className="font-display text-base font-bold text-[#EA580C]">التنمر الجسدي</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    الضرب، الدفع، العرقلة، أو أخذ وإتلاف المحفظة والأدوات المدرسية.
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-[#0F4C81]">التنمر اللفظي</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    إطلاق الألقاب الجارحة، السخرية من الشكل أو اللهجة، الشتم أو التهديد.
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-teal-700]">التنمر النفسي والمعنوي</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    التخويف المستمر، الإحراج المتعمّد، أو الاستهزاء الدائم بآراء الزميل.
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-[#0F4C81]">التنمر الاجتماعي</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    إقصاء التلميذ من اللعب أو المجموعة عمدًا ونشر الإشاعات الكاذبة لعزله.
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-[#EA580C]">التنمر الإلكتروني</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    إرسال رسائل مؤذية، نشر صور دون إذن، أو السخرية في مجموعات الدردشة.
                  </p>
                </div>
              </div>
            </div>

            {/* Row 3: Règle d'or & actions rapides */}
            <div className="flex flex-col justify-between gap-5 py-6 lg:flex-row lg:items-center">
              <p className="max-w-3xl text-sm font-semibold leading-relaxed text-teal-900 sm:text-base">
                القاعدة الذهبية: التلميذ الذي يتعرّض للتنمر لا يتحمّل أي ذنب أبدًا. كسر الصمت والتبليغ لدى بالغ موثوق (الوالدان، الأستاذ، مستشار التوجيه أو مدير المدرسة) هو الخطوة الأولى لإنهاء الأذى.
              </p>
              <div className="flex flex-wrap shrink-0 gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('victims')}
                  className="rounded-lg bg-[#0F4C81] px-4 py-2 font-display text-xs font-bold text-white transition-colors hover:bg-[#1D63B8] sm:text-sm cursor-pointer"
                >
                  دليل حماية الضحايا
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-display text-xs font-bold text-[#EA580C] transition-colors hover:bg-orange-50 sm:text-sm cursor-pointer"
                >
                  اختبر معلوماتك
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Multi-page Directory */}
        <div>
          <h2 className="mb-2 font-display text-2xl font-extrabold text-slate-900">
            تصفّح صفحات الموقع
          </h2>
          <p className="mb-6 text-slate-600">
            انتقل مباشرة إلى الفضاء المخصص لك لتجد الإرشادات، الملصقات التوعوية، والأنشطة التفاعلية.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NAV_ITEMS.filter((item) => item.id !== 'home').map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.16 }}
                onClick={() => onNavigate(item.id)}
                className="flex flex-col items-start justify-between rounded-xl border border-slate-200 bg-white p-5 text-right transition-colors hover:border-blue-300 cursor-pointer"
              >
                <div>
                  <span className="font-display text-xs font-bold text-teal-700 tabular-nums">
                    صفحة {idx + 1}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0F4C81]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{item.shortDesc}</p>
                </div>
                <span className="mt-4 font-display text-xs font-bold text-[#EA580C]">
                  افتح الصفحة ←
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        <EmergencyNumbersSection />

        <PageFooterNav
          nextPage={{ id: 'victims', label: 'الضحايا' }}
          onNavigate={onNavigate}
        />
      </section>
    </div>
  );
}
