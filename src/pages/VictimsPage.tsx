import { useState } from 'react';
import { motion } from 'motion/react';
import { HeartHandshake, BookOpen, UserCheck } from 'lucide-react';
import { PageId } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PageFooterNav } from '../components/PageFooterNav';
import { EmergencyNumbersSection } from '../components/EmergencyNumbersSection';

interface VictimsPageProps {
  onNavigate: (page: PageId) => void;
}

type SignFilter = 'all' | 'behavioral' | 'emotional' | 'academic';

export function VictimsPage({ onNavigate }: VictimsPageProps) {
  const [filter, setFilter] = useState<SignFilter>('all');

  const cards = [
    {
      key: 'behavioral' as const,
      title: 'علامات سلوكية واجتماعية',
      icon: UserCheck,
      tone: 'bg-orange-50 text-[#EA580C]',
      items: [
        'العزلة المفاجئة وتجنّب الجلوس أو اللعب مع الزملاء في الساحة.',
        'تلف الملابس أو الأدوات المدرسية أو ضياعها بشكل متكرر.',
        'تغيّر نمط النوم أو الشهية وطلب تغيير مسار الذهاب للمدرسة.',
      ],
    },
    {
      key: 'emotional' as const,
      title: 'علامات وآثار نفسية',
      icon: HeartHandshake,
      tone: 'bg-teal-50 text-teal-700',
      items: [
        'شعور مستمر بالقلق أو الحزن وفقدان الثقة بالنفس.',
        'انفعال غير معتاد أو بكاء بعد العودة من المدرسة.',
        'شكوى متكررة من آلام البطن أو الرأس صباحًا بسبب التوتر.',
      ],
    },
    {
      key: 'academic' as const,
      title: 'علامات وآثار دراسية',
      icon: BookOpen,
      tone: 'bg-sky-50 text-[#0F4C81]',
      items: [
        'تراجع مفاجئ في النتائج أو إهمال الواجبات المدرسية.',
        'صعوبة التركيز داخل القسم وتجنّب المشاركة خوفًا من السخرية.',
        'الغياب المتكرر أو اختلاق الأعذار للبقاء في المنزل.',
      ],
    },
  ];

  const visibleCards = filter === 'all' ? cards : cards.filter((c) => c.key === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mb-2 text-sm font-bold text-teal-700">حماية ودعم المتضررين</p>
          <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
            الضحايا: لست وحدك ولا ذنب لك أبدًا
          </h1>
          <p className="mb-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            يتعرّض التلميذ الضحية لأذى متكرر قد يكون جسديًا أو لفظيًا أو نفسيًا أو اجتماعيًا. أهم حقيقة يجب أن يعرفها كل طفل وأسرة هي أن <strong>الضحية لا تتحمل أي مسؤولية أبدًا</strong> عن السلوك المؤذي الموجّه ضدها.
          </p>
          <div className="rounded-xl border border-teal-200 bg-teal-50 p-5 space-y-2 text-sm font-medium text-teal-900 sm:text-base">
            <p className="font-bold">حقائق أساسية لحمايتك ودعمك:</p>
            <ul className="list-disc space-y-1.5 pr-5">
              <li><strong>لديك الحق في الحماية الكاملة</strong> من طرف المدرسة والأسرة والسلطات.</li>
              <li><strong>لست مضطراً لتحمل أو حل هذه المشكلة بمفردك</strong>؛ طلب المساعدة ليس وشاية بل هو حق وحماية مشروعة.</li>
              <li><strong>لا تحاول مواجهة المعتدي بمفردك</strong>، وتجنب الاعتقاد الخاطئ بأنه يجب عليك «التحمل بصمت» أو «التجاهل والتغاضي» فالتنمر ليس خلافاً عادياً.</li>
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5"
        >
          <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <ResilientImage
              src="/src/assets/images/poster_support_victims_1796844004846.jpg"
              alt="ملصق توعوي يظهر دعم الصديق والأستاذة لتلميذة متأثرة في المدرسة"
              fallbackTitle="لست وحدك.. صوتك مسموع"
              className="aspect-[3/4] w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="mb-6">
        <h2 className="mb-4 font-display text-2xl font-extrabold text-slate-900">
          كيف نتعرف على معاناة الضحية؟
        </h2>
        <div
          role="tablist"
          aria-label="تصنيف علامات التعرض للتنمر"
          className="inline-flex flex-wrap gap-1.5 rounded-lg bg-slate-200 p-1"
        >
          {[
            { id: 'all' as const, label: 'جميع العلامات' },
            { id: 'behavioral' as const, label: 'سلوكية' },
            { id: 'emotional' as const, label: 'نفسية وعاطفية' },
            { id: 'academic' as const, label: 'دراسية' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-4 py-2 font-display text-xs font-bold transition-colors sm:text-sm cursor-pointer ${
                filter === tab.id
                  ? 'bg-white text-[#0F4C81] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {visibleCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.key} className="rounded-xl border border-slate-200 bg-white p-6">
              <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${card.tone}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-3 font-display text-lg font-bold text-[#0F4C81]">{card.title}</h3>
              <ul className="list-disc space-y-2 pr-5 text-sm leading-relaxed text-slate-600">
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <EmergencyNumbersSection />

      <PageFooterNav
        prevPage={{ id: 'home', label: 'الرئيسية' }}
        nextPage={{ id: 'cyberbullying', label: 'التنمر الإلكتروني' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
