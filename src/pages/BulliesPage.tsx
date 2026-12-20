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
          <p className="mb-2 text-sm font-bold text-teal-700">فهم السلوك وتقويمه تربويًا دون وصم</p>
          <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
            التقويم التربوي والتكفل بالتلميذ الذي مارس الإساءة
          </h1>
          <p className="mb-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            نحن نرفض <strong>السلوك المؤذي</strong> بحزم، لكننا لا نصم التلميذ بصفة ثابتة أو نعوت مثل «متنمر»، بل نتعامل معه كطفل يحتاج إلى فهم أثر أفعاله، تحمل المسؤولية، والإصلاح الإيجابي تحت إشراف تربوي.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0F4C81]">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="mb-1 font-display text-base font-bold text-[#0F4C81]">
                  1. فهم الأسباب والأثر (فهم المشكلة من جذورها)
                </h2>
                <p className="text-sm text-slate-600">
                  لماذا تصرف هكذا؟ قد يعكس السلوك صعوبات في التعبير عن المشاعر، ضغوطاً نفسية، أو رغبة غير مدركة في لفت الانتباه. نساعده على رؤية أثر تصرفه في مشاعر زميله.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#EA580C]">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="mb-1 font-display text-base font-bold text-[#0F4C81]">
                  2. المسؤولية والإصلاح المُشرف (Réparation encadrée)
                </h2>
                <p className="text-sm text-slate-600">
                  العقوبة وحدها لا تبني الأخلاق. نطلب منه تحمل مسؤولية خطأه عبر إصلاح الضرر بطريقة تربوية (مثل الاعتذار الصادق، المساهمة في أنشطة صفية إيجابية، أو مساعدة الزملاء) دون إذلال أو إهانة.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                <ThumbsUp className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="mb-1 font-display text-base font-bold text-[#0F4C81]">
                  3. الدعم التربوي والنفسي المستمر
                </h2>
                <p className="text-sm text-slate-600">
                  مرافقة التلميذ مع مستشار التوجيه المدرسي والأولياء لتعلم مهارات الذكاء العاطفي، حل النزاعات بالحوار، وبناء ثقة بالنفس تقوم على الاحترام المتبادل لا السيطرة.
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
