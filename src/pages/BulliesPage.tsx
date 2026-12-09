import { motion } from 'motion/react';
import { HelpCircle, AlertTriangle, ThumbsUp } from 'lucide-react';
import { PageId } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PageFooterNav } from '../components/PageFooterNav';

interface BulliesPageProps {
  onNavigate: (page: PageId) => void;
}

export function BulliesPage({ onNavigate }: BulliesPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mb-2 text-sm font-bold text-teal-700">فهم السلوك وتقويمه تربويًا</p>
          <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
            المتنمرون: نُوقف السلوك المؤذي ونُقوّم صاحبه
          </h1>
          <p className="mb-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            مواجهة التنمر بشكل جذري تعني حماية الضحية أولًا، وفي الوقت ذاته وضع حدود واضحة وحازمة للتلميذ القائم بالتنمر مع مرافقته تربويًا لاكتساب التعاطف والاحترام.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0F4C81]">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="mb-1 font-display text-base font-bold text-[#0F4C81]">
                  لماذا يلجأ بعض التلاميذ إلى التنمر؟
                </h2>
                <p className="text-sm text-slate-600">
                  قد يكون السبب تقليد سلوك عنيف، الرغبة في لفت الانتباه أو إثبات الذات بطريقة خاطئة، صعوبة التعبير عن الغضب، أو غياب الإحساس بأثر الكلمات المؤذية في مشاعر الآخرين.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#EA580C]">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="mb-1 font-display text-base font-bold text-[#0F4C81]">
                  نرفض السلوك لا التلميذ
                </h2>
                <p className="text-sm text-slate-600">
                  يجب إيقاف أي إيذاء فورًا وتطبيق قواعد المدرسة بوضوح لتحميل التلميذ مسؤولية أفعاله، دون اللجوء إلى العنف أو الإهانة التي قد تزيد من حدّة السلوك العدواني.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                <ThumbsUp className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="mb-1 font-display text-base font-bold text-[#0F4C81]">
                  كيف نساعده على التغيير الإيجابي؟
                </h2>
                <p className="text-sm text-slate-600">
                  إشراك الأسرة ومستشار التوجيه المدرسي، تنمية مهارات الحوار وضبط الغضب، وتشجيع المشاركة في أنشطة رياضية وفنية جماعية تُعزز الاحترام المتبادل.
                </p>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5"
        >
          <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <ResilientImage
              src="/src/assets/images/poster_empathy_harmony_1796844004960.jpg"
              alt="ملصق توعوي عن التعاطف والصداقة والتفاهم داخل القسم الدراسي"
              fallbackTitle="بالحوار والتعاطف نُنهي الأذى"
              className="aspect-[3/4] w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>
      </div>

      <PageFooterNav
        prevPage={{ id: 'parents', label: 'فضاء الأولياء' }}
        nextPage={{ id: 'administration', label: 'فضاء الإدارة' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
