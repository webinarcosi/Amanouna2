import { motion } from 'motion/react';
import { ShieldAlert, Users, MessageSquareQuote, CheckCircle2, AlertTriangle, Heart } from 'lucide-react';
import { PageId } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PageFooterNav } from '../components/PageFooterNav';
import { EmergencyNumbersSection } from '../components/EmergencyNumbersSection';

interface BystandersPageProps {
  onNavigate: (page: PageId) => void;
}

export function BystandersPage({ onNavigate }: BystandersPageProps) {
  const safeGestures = [
    {
      num: '01',
      title: 'لا تضحك ولا تشارك في السخرية',
      desc: 'الضحك أو التصفيق أو تداول التعليقات المسيئة يمنح المتنمر قوة إضافية ويشجعه. ارفض المشاركة بصمتك أو بتعبيرات وجهك.',
    },
    {
      num: '02',
      title: 'ساند الضحية في السر أو العلن',
      desc: 'اقترب من زميلك بعد انتهاء الموقف، قل له كلمات طيبة مثل «أنا معك ولا تقلق»، أو امشِ معه في الساحة؛ مجرد الرفقة تكسر عزلة الخوف.',
    },
    {
      num: '03',
      title: 'أبلغ بالغًا موثوقًا فورًا',
      desc: 'الإبلاغ عن أذى يتعرض له زميلك ليس «وشاية»، بل هو شهامة وموقف نبيل يحميه ويوقف العنف قبل أن تفاقم.',
    },
    {
      num: '04',
      title: 'لا تعرّض نفسك للخطر المباشر',
      desc: 'إذا كان الموقف خطيرًا أو عنيفًا جسديًا، فلا تدخل في عراك فردي مع المعتدي، بل توجه مباشرة لإعلام الأستاذ أو المراقب أو الإدارة.',
    },
    {
      num: '05',
      title: 'وثّق ولا تنشر (في التنمر الإلكتروني)',
      desc: 'إذا رأيت منشورًا مسيئًا أو فيديو مهينًا لزميلك عبر الهاتف، احتفظ بلقطة شاشة ولا تقم بإعادة نشره أو مشاركته أبدًا.',
    },
  ];

  const dialogues = [
    {
      situation: 'في ساحة المدرسة: زميل يتعرض للسخرية من لهجته أو مظهره',
      action: 'ماذا تقول أو تفعل؟',
      phrase: '«هذا الكلام غير لطيف وتوقفوا عن هذا.. تعال معي إلى الملعب يا أخي»',
      tip: 'تسحب زميلك بلطف وتبتعدان معًا نحو مكان تواجد المراقبين أو الأساتذة.',
    },
    {
      situation: 'في مجموعة دردشة عبر الهاتف: تداول صورة أو رسالة محرجة لزميل',
      action: 'كيف تتصرف كشاهد إيجابي؟',
      phrase: '«هذا عيب ولا يجوز نشر أشياء تؤذي زميلنا.. احذفوا هذه الرسالة»',
      tip: 'لا تقم بالإعجاب، لا تعلق بسخرية، ولا تعيد نشر الصورة، ثم أبلغ الوالدين أو الأستاذ.',
    },
    {
      situation: 'عندما تتردد في إبلاغ الإدارة خوفاً من نظرة الآخرين',
      action: 'تذكر دائماً:',
      phrase: '«التبليغ عن أذى حقيقي ليس وشاية، بل إنقاذ لزميل يحتاج لمن يقف معه»',
      tip: 'يمكنك إخبار مستشار التوجيه أو الأستاذ بشكل سري ودون الكشف عن هويتك إن رغبت.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mb-2 text-sm font-bold text-orange-600">فضاء التلاميذ · دور الشاهد الإيجابي</p>
          <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
            أنا شاهد: صوتك وشجاعتك يكسران جدار الصمت
          </h1>
          <p className="mb-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            غالباً ما يبدأ التنمر أمام أنظار زملاء آخرين (الشهود). الشاهد هو المفتاح الأساسي لإيقاف التنمر؛ فإما أن يكون صمته تشجيعاً للمتنمر، أو أن يكون تدخله الذكي درعاً واقياً للضحية.
          </p>
          <div className="rounded-xl border border-orange-200 bg-orange-50 p-5 text-sm font-medium text-orange-950 sm:text-base">
            <strong>قاعدة ذهبية:</strong> «الوقوف مع المظلوم ليس تدخلاً في شؤون الآخرين، بل هو واجب إنساني وأخلاقي وتربوي».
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
              src="/src/assets/images/poster_students_stand_together_1796844006726.jpg"
              alt="تلاميذ يقفون معاً بتضامن في المدرسة"
              fallbackTitle="الشاهد الإيجابي يصنع الفارق"
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* 5 Safe Gestures */}
      <div className="mb-14">
        <h2 className="mb-6 font-display text-2xl font-extrabold text-slate-900">
          الخطوات الـ 5 للتدخل الآمن (كن شاهداً إيجابياً)
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {safeGestures.map((gesture) => (
            <div key={gesture.num} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-display text-2xl font-black text-orange-600">{gesture.num}</span>
                  <CheckCircle2 className="h-5 w-5 text-teal-600" aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-[#0F4C81]">{gesture.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{gesture.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Role Plays and Ready-to-Use Phrases */}
      <div className="mb-14 rounded-2xl border border-sky-100 bg-sky-50/70 p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F4C81] text-white">
            <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#0F4C81]">مواقف تطبيقية وعبارات جاهزة</h2>
            <p className="text-sm text-slate-600">تعلّم ماذا تقول وكيف تتصرف في اللحظات الحرجة داخل المدرسة أو عبر الهاتف.</p>
          </div>
        </div>

        <div className="space-y-6">
          {dialogues.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-sky-200 bg-white p-5 shadow-xs">
              <div className="mb-2 flex items-start justify-between gap-4">
                <span className="inline-flex items-center rounded-md bg-sky-100 px-2.5 py-1 text-xs font-bold text-[#0F4C81]">
                  الموقف {idx + 1}
                </span>
                <span className="text-xs font-medium text-slate-500">{item.action}</span>
              </div>
              <h3 className="mb-3 font-display text-base font-bold text-slate-900">{item.situation}</h3>
              <div className="mb-3 rounded-lg bg-orange-50 p-3 text-sm font-semibold text-orange-950 border-r-4 border-orange-500">
                « {item.phrase} »
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                <strong>نصيحة تربوية:</strong> {item.tip}
              </p>
            </div>
          ))}
        </div>
      </div>

      <EmergencyNumbersSection />

      <PageFooterNav
        prevPage={{ id: 'students', label: 'فضاء التلاميذ' }}
        nextPage={{ id: 'parents', label: 'فضاء الأولياء' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
