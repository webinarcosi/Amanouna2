import { motion } from 'motion/react';
import { ShieldAlert, Camera, Ban, Users } from 'lucide-react';
import { PageId } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PageFooterNav } from '../components/PageFooterNav';

interface CyberPageProps {
  onNavigate: (page: PageId) => void;
}

export function CyberPage({ onNavigate }: CyberPageProps) {
  const rules = [
    {
      icon: ShieldAlert,
      tone: 'bg-orange-50 text-[#EA580C]',
      title: 'أشكال التنمر الإلكتروني',
      desc: 'إرسال رسائل جارحة أو تهديدات عبر التطبيقات، السخرية في مجموعات الدردشة المدرسية، نشر صور دون إذن، أو انتحال الحسابات.',
    },
    {
      icon: Camera,
      tone: 'bg-sky-50 text-[#0F4C81]',
      title: 'لا تردّ واحفظ الدليل',
      desc: 'تجنب الرد بالمثل لأن ذلك يزيد المشكلة. التقط لقطة شاشة (Capture d’écran) تُظهر الرسالة والمحتوى لتقديمها لوالديك أو المدرسة.',
    },
    {
      icon: Ban,
      tone: 'bg-teal-50 text-teal-700',
      title: 'الحظر وضبط الخصوصية',
      desc: 'استخدم أداة الحظر والتبليغ داخل المنصة فورًا، واضبط إعدادات الخصوصية لحماية صورك وبياناتك الشخصية وكلمات المرور.',
    },
    {
      icon: Users,
      tone: 'bg-orange-50 text-[#EA580C]',
      title: 'أخبر بالغًا موثوقًا فورًا',
      desc: 'شارك والديك أو أستاذك بما يصلك على الهاتف. الصمت يطيل الأذى، بينما التبليغ يضمن حمايتك الرقمية والنفسية.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mb-2 text-sm font-bold text-teal-700">الأمان الرقمي للتلاميذ</p>
          <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
            التنمر الإلكتروني: احمِ نفسك في الفضاء الرقمي
          </h1>
          <p className="mb-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            قد يتواصل التنمر خارج أسوار المدرسة عبر الهواتف الذكية ووسائل التواصل الاجتماعي. التعلّم الصحيح لقواعد الأمان الرقمي يحمي التلاميذ من الإحراج والضغط النفسي.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {rules.map((rule) => {
              const Icon = rule.icon;
              return (
                <div key={rule.title} className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg ${rule.tone}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mb-1.5 font-display text-base font-bold text-[#0F4C81]">{rule.title}</h2>
                  <p className="text-sm leading-relaxed text-slate-600">{rule.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5"
        >
          <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-blue-100 bg-white p-3 shadow-sm">
            <ResilientImage
              src="/src/assets/images/poster_cyber_shield_1796844005039.jpg"
              alt="ملصق توعوي لدرع الأمان الرقمي يحمي التلميذ من الرسائل المسيئة عبر الهاتف"
              fallbackTitle="درع الأمان الرقمي"
              className="aspect-[3/4] w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>
      </div>

      <PageFooterNav
        prevPage={{ id: 'victims', label: 'الضحايا' }}
        nextPage={{ id: 'students', label: 'فضاء التلاميذ' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
