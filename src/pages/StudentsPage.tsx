import { useState } from 'react';
import { motion } from 'motion/react';
import { PageId } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { PageFooterNav } from '../components/PageFooterNav';
import { EmergencyNumbersSection } from '../components/EmergencyNumbersSection';

export type StudentAudience = 'all' | 'girls' | 'boys';

interface StudentsPageProps {
  audience?: StudentAudience;
  onNavigate: (page: PageId) => void;
}

export function StudentsPage({ audience = 'all', onNavigate }: StudentsPageProps) {
  const [role, setRole] = useState<'victim' | 'bystander'>('victim');

  const audienceContent: Record<
    StudentAudience,
    {
      kicker: string;
      title: string;
      intro: string;
      victimSteps: { title: string; text: string }[];
      bystanderSteps: { title: string; text: string }[];
    }
  > = {
    all: {
      kicker: 'لك أيها التلميذ وأيتها التلميذة',
      title: 'فضاء التلاميذ: شجاعتك تصنع الأمان',
      intro:
        'أنت شريك أساسي في جعل مدرستك مكانًا يسوده الاحترام والصداقة. اختر القسم المخصص أو الموقف المناسب لتعرف كيف تتصرف بذكاء ولطف.',
      victimSteps: [
        {
          title: '1. لديك الحق في الحماية',
          text: 'أنت لست وحدك؛ لديك الحق الكامل في الحماية من قبل المدرسة والأسرة. تجنب الاعتقاد الخاطئ بأنه يجب عليك «التحمل بصمت» أو «التجاهل والتغاضي»، فالتنمر ليس خلافاً عادياً.',
        },
        {
          title: '2. لا تواجه المعتدي بمفردك',
          text: 'لا تذهب إلى مواجهات فردية مع من يسيء إليك ولا ترد بالعنف. ابتعد فورًا نحو مكان آمن يتواجد فيه الأساتذة والأصدقاء.',
        },
        {
          title: '3. لست مضطراً لحل المشكلة بمفردك',
          text: 'طلب المساعدة والدعم ليس وشاية أو ضعفا، بل هو حق أصيل وخطوة شجاعة تضع حداً للأذى بسرعة.',
        },
        {
          title: '4. الضحية لا ذنب لها أبدًا',
          text: 'مهما حدث، فأنت تستحق الاحترام والأمان التام. احكِ لأستاذك أو والديك أو مستشار التوجيه فورًا.',
        },
      ],
      bystanderSteps: [
        {
          title: '1. لا تضحك ولا تصفّق',
          text: 'الضحك أو التشجيع يمنح القائم بالتنمر قوة إضافية. ارفض المشاركة في السخرية دائمًا.',
        },
        {
          title: '2. لا تصوّر ولا تنشر',
          text: 'تصوير زميلك في موقف صعب ونشره عبر الهاتف يضاعف ألمه ويعد مشاركة في التنمر الإلكتروني.',
        },
        {
          title: '3. قف بجانب زميلك بلطف',
          text: 'امشِ معه أو اجلس بجانبه، فوجود صديق واحد مخلص يخفف الخوف ويعيد الثقة فورًا.',
        },
        {
          title: '4. أبلغ الأستاذ أو الإدارة',
          text: 'الإخبار عن أذى يتعرض له زميلك ليس وشاية، بل موقف نبيل لحمايته.',
        },
      ],
    },
    girls: {
      kicker: 'فضاء التلاميذ · ركن البنات (التلميذات)',
      title: 'ركن البنات: ثقتك بنفسكِ وحقكِ في الأمان',
      intro:
        'أيتها التلميذة، من حقكِ أن تعيشي أيامكِ المدرسية في طمأنينة واحترام. لا تقبلي أبدًا السخرية من مظهركِ أو لباسكِ أو صوتكِ، أو محاولات الإقصاء من الصديقات أو المضايقة عبر الهاتف.',
      victimSteps: [
        {
          title: '1. لديكِ الحق في الحماية الكاملة',
          text: 'أنتِ لستِ وحدكِ ولستِ مسؤولة عما يتعرض لكِ. تجنبي الاعتقاد الخاطئ بأنه يجب عليكِ «التحمل بصمت» أو «التجاهل»، فالتنمر أذى حقيقي يتطلب الحماية.',
        },
        {
          title: '2. لا تواجهي المعتدي بمفردكِ',
          text: 'تجنبي المواجهات الفردية الانفرادية مع من يسيء إليكِ، وابتعدي فوراً نحو زميلات مخلصات أو أستاذة.',
        },
        {
          title: '3. لستِ مضطرة لحل المشكلة بمفردكِ',
          text: 'طلب المساعدة من والدتكِ أو أستاذتكِ أو مستشارة التوجيه ليس وشاية، بل هو حق وخطوة شجاعة لحمايتكِ.',
        },
        {
          title: '4. الضحية لا ذنب لها أبدًا',
          text: 'مهما قيل لكِ، فأنتِ تستحقين الاحترام والأمان. احكِ لمن تثقين به فورًا.',
        },
      ],
      bystanderSteps: [
        {
          title: '1. ارفضي نشر الشائعات بين الصديقات',
          text: 'توقفي عن تداول أي كلام يجرح زميلة أو يسيء لسمعتها، فالكلمة الطيبة تحمي المشاعر.',
        },
        {
          title: '2. ادعي الزميلة المعزولة للانضمام إليكنّ',
          text: 'إذا رأيتِ فتاة تجلس وحدها في الساحة أو تتعرض للهمس والضحك، اقتربي منها بلطف ورافقيها.',
        },
        {
          title: '3. احمي زميلتكِ في مجموعات الدردشة',
          text: 'لا توافقي على السخرية من زميلاتكِ عبر الهاتف، وأبلغي أستاذتكِ أو الإدارة إذا لاحظتِ مضايقة متكررة.',
        },
        {
          title: '4. تحدّثي مع مسؤولة أو بالغ موثوق',
          text: 'مساندتكِ لزميلتكِ وأخبار الإدارة التربوية يوقف الأذى بسرعة وسريّة.',
        },
      ],
    },
    boys: {
      kicker: 'فضاء التلاميذ · ركن الأولاد (التلاميذ)',
      title: 'ركن الأولاد: الرجولة والشجاعة في الاحترام',
      intro:
        'أيها التلميذ، القوة الحقيقية لا تقاس بالصراخ أو الدفع أو فرض السيطرة على الآخرين، بل بضبط النفس، احترام الزملاء، والوقوف مع الحق دون عنف.',
      victimSteps: [
        {
          title: '1. لديك الحق في الحماية الكاملة',
          text: 'أنت لست وحدك، ولديك الحق في الحماية. تجنب الاعتقاد الخاطئ بأنه يجب عليك «التحمل بصمت» أو «التجاهل»، فالتنمر أذى يحتاج لتدخل وحماية.',
        },
        {
          title: '2. لا تواجه المعتدي بمفردك',
          text: 'لا تدخل في مواجهات عضلية أو انفرادية مع من يسيء إليك؛ ابتعد فوراً وتوجه نحو الأستاذ أو المراقب أو الإدارة.',
        },
        {
          title: '3. لست مضطراً لحل المشكلة بمفردك',
          text: 'طلب المساعدة ليس ضعفاً بل هو شجاعة ورجولة حقيقية، وليس وشاية بل حق يحميك.',
        },
        {
          title: '4. الضحية لا ذنب لها أبدًا',
          text: 'مهما حاول البعض إشعارك بالعكس، فأنت بريء وتستحق الاحترام التام. تحدث مع والديك أو أستاذك بلا تردد.',
        },
      ],
      bystanderSteps: [
        {
          title: '1. لا تشجّع التنمر في الساحة أو الملعب',
          text: 'توقّف عن الضحك أو التصفيق عندما يدفع تلميذ زميله أو يسخر من جسمه أو لهجته.',
        },
        {
          title: '2. ساند زميلك بكلمة أو رفقة',
          text: 'قف بجانب التلميذ الذي يتعرض للمضايقة واصطحبه بعيدًا عن الموقف؛ مجرد وجودك معه يكسر عزلة الخوف.',
        },
        {
          title: '3. لا تصوّر الشجارات أو المقالب المؤذية',
          text: 'تصوير المواقف المحرجة أو الاعتداءات ونشرها عبر الهاتف يضاعف الضرر ويعد مشاركة في الأذى.',
        },
        {
          title: '4. أبلغ الأستاذ أو مستشار التوجيه فورًا',
          text: 'إخبار الكبار لحماية زميلك من الأذى مسؤولية أخلاقية وشهامة حقيقية.',
        },
      ],
    },
  };

  const activeContent = audienceContent[audience];
  const steps = role === 'victim' ? activeContent.victimSteps : activeContent.bystanderSteps;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="mb-2 text-sm font-bold text-teal-700">{activeContent.kicker}</p>
          <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
            {activeContent.title}
          </h1>
          <p className="mb-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            {activeContent.intro}
          </p>

          {/* Sub-menu Audience Switcher */}
          <div className="mb-6 flex flex-wrap gap-2" role="navigation" aria-label="أقسام فضاء التلاميذ">
            <button
              type="button"
              onClick={() => onNavigate('students')}
              className={`rounded-lg px-4 py-2 font-display text-xs font-bold transition-colors sm:text-sm cursor-pointer ${
                audience === 'all'
                  ? 'bg-[#0F4C81] text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-sky-50'
              }`}
            >
              فضاء التلاميذ العام
            </button>
            <button
              type="button"
              onClick={() => onNavigate('students-girls')}
              className={`rounded-lg px-4 py-2 font-display text-xs font-bold transition-colors sm:text-sm cursor-pointer ${
                audience === 'girls'
                  ? 'bg-[#0D9488] text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-teal-50'
              }`}
            >
              البنات (التلميذات)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('students-boys')}
              className={`rounded-lg px-4 py-2 font-display text-xs font-bold transition-colors sm:text-sm cursor-pointer ${
                audience === 'boys'
                  ? 'bg-[#EA580C] text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-orange-50'
              }`}
            >
              الأولاد (التلاميذ)
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="rounded-lg bg-[#EA580C] px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-[#C2410C] cursor-pointer"
            >
              جرّب اختبار المعلومات (5 أسئلة)
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-6"
        >
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <ResilientImage
              src="/src/assets/images/poster_students_stand_together_1796844006726.jpg"
              alt="تلاميذ جزائريون يقفون في دائرة واحدة حول درع المدرسة والكتاب"
              fallbackTitle="نقف معًا ضد التنمر"
              className="aspect-video w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* Role Toggle */}
      <div
        role="tablist"
        aria-label="مواقف فضاء التلاميذ"
        className="mb-6 inline-flex flex-wrap gap-1.5 rounded-lg bg-slate-200 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={role === 'victim'}
          onClick={() => setRole('victim')}
          className={`rounded-md px-4 py-2 font-display text-sm font-bold transition-colors cursor-pointer ${
            role === 'victim' ? 'bg-white text-[#0F4C81] shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          إذا تعرضتُ للتنمر
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={role === 'bystander'}
          onClick={() => setRole('bystander')}
          className={`rounded-md px-4 py-2 font-display text-sm font-bold transition-colors cursor-pointer ${
            role === 'bystander' ? 'bg-white text-[#0F4C81] shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          إذا شاهدتُ زميلًا يتعرض للتنمر
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {steps.map((step) => (
          <div key={step.title} className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-2 font-display text-lg font-bold text-[#0F4C81]">{step.title}</h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{step.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-orange-200 bg-orange-50 p-6">
        <h3 className="mb-2 font-display text-lg font-extrabold text-orange-900">
          من هو البالغ الموثوق الذي تتحدث إليه؟
        </h3>
        <p className="mb-3 text-sm text-orange-950/90 sm:text-base">
          لا تحتفظ بالخوف أو الحزن وحدك. تحدّث فورًا مع شخص راشد تثق به ليحميك ويساعدك:
        </p>
        <ul className="list-disc space-y-1.5 pr-5 text-sm font-medium text-orange-950">
          <li>والداك أو أحد أفراد أسرتك الراشدين في البيت.</li>
          <li>أستاذك في القسم أو أي أستاذ ترتاح للحديث معه.</li>
          <li>مستشار التوجيه والإرشاد المدرسي (CPE) أو مدير المؤسسة.</li>
        </ul>
      </div>

      {/* Concrete Scripts & Action Tools for Students */}
      <div className="mt-10 space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-extrabold text-[#0F4C81]">
          أدوات ونصوص عملية لكل تلميذ وتلميذة
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Script 1: What to say */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-5">
            <h3 className="mb-2 font-display text-base font-bold text-[#0F4C81]">
              1. ماذا تقول لأستاذ أو بالغ موثوق؟ (صيغة جاهزة)
            </h3>
            <p className="mb-3 text-xs leading-relaxed text-slate-600">
              استخدم هذه الكلمات البسيطة لطلب الدعم بثقة:
            </p>
            <div className="rounded-lg bg-white p-3 text-sm font-semibold text-slate-900 border-r-4 border-teal-600 shadow-xs">
              «أستاذي / أستاذتي، أريد أن أتحدث معك في موضوع يزعقني ويقلق راحتي في المدرسة منذ أيام، وأحتاج لمساعدتك وحمايتي لأنني لا أستطيع تحمله بمفردي».
            </div>
          </div>

          {/* Script 2: Describe facts */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-5">
            <h3 className="mb-2 font-display text-base font-bold text-[#0F4C81]">
              2. كيف تصف الوقائع بدقة للإدارة؟
            </h3>
            <p className="mb-2 text-xs leading-relaxed text-slate-600">
              عند الإبلاغ، اذكر التفاصيل الـ 6 التالية بوضوح:
            </p>
            <ul className="list-disc space-y-1 pr-4 text-xs font-medium text-slate-700">
              <li><strong>من:</strong> من هو الشخص أو الأشخاص الذين قاموا بالإساءة؟</li>
              <li><strong>ماذا:</strong> ماذا حدث بالضبط (ألفاظ، دفع، سخرية، تهديد)؟</li>
              <li><strong>متى:</strong> في أي وقت أو حصة وقع الحادث؟</li>
              <li><strong>أين:</strong> في الساحة، القسم، المدخل، أو عبر الهاتف؟</li>
              <li><strong>كم مرة:</strong> هل حدث لأول مرة أم تكرر عدة مرات؟</li>
              <li><strong>الشهود:</strong> هل شاهد أحد من الزملاء ما حدث؟</li>
            </ul>
          </div>

          {/* Script 3: Cyberbullying 5 steps */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-5">
            <h3 className="mb-2 font-display text-base font-bold text-[#0F4C81]">
              3. التنمر الإلكتروني: الـ 5 خطوات السريعة
            </h3>
            <ol className="list-decimal space-y-1.5 pr-4 text-xs font-medium text-slate-700">
              <li><strong>احتفظ بالدليل:</strong> لا تحذف الرسائل أو الصور، التقط صورة شاشة (Screenshot).</li>
              <li><strong>لا ترد أبداً:</strong> الرد يزيد المشكلة اشتعالاً.</li>
              <li><strong>احظر الحساب:</strong> امنع المسيء من التواصل معك تماماً.</li>
              <li><strong>بلّغ المنصة:</strong> استخدم خيار الإبلاغ (Report) عن الإساءة.</li>
              <li><strong>أخبر والديك أو أستاذك:</strong> شاركهم الدليل فوراً.</li>
            </ol>
          </div>

          {/* Script 4: Appointment with CPE/Admin */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-5">
            <h3 className="mb-2 font-display text-base font-bold text-[#0F4C81]">
              4. كيف تطلب موعداً مع المستشار أو الإدارة؟
            </h3>
            <p className="mb-3 text-xs leading-relaxed text-slate-600">
              يمكنك التوجه مباشرة إلى مكتب مستشار التوجيه والإرشاد المدرسي (CPE) أو مراقب الحسبان وتقول:
            </p>
            <div className="rounded-lg bg-white p-3 text-sm font-semibold text-slate-900 border-r-4 border-orange-500 shadow-xs">
              «من فضلك يا أستاذ، هل يمكنني التحدث معك على انفراد في مكتبك بخصوص موضوع شخصي يخص دراستي وأماني في المؤسسة؟»
            </div>
          </div>
        </div>
      </div>

      <EmergencyNumbersSection />

      <PageFooterNav
        prevPage={{ id: 'cyberbullying', label: 'التنمر الإلكتروني' }}
        nextPage={{ id: 'parents', label: 'فضاء الأولياء' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
