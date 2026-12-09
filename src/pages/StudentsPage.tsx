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
          title: '1. عبّر بوضوح وابتعد بأمان',
          text: 'انظر بثقة وقل بحزم: «توقف، هذا لا يعجبني»، ثم ابتعد نحو مكان يتواجد فيه الأساتذة أو أصدقاؤك.',
        },
        {
          title: '2. لا تردّ بالعنف أو الإساءة',
          text: 'الرد بالمثل قد يزيد المشكلة ويعرضك للأذى. الشجاعة الحقيقية هي التحكم في النفس وطلب الدعم.',
        },
        {
          title: '3. أبلغ بالغًا موثوقًا فورًا',
          text: 'أخبر والديك أو أستاذك أو مستشار التوجيه أو مدير المدرسة. الحديث ينهي الأذى، أما الصمت فيطيله.',
        },
        {
          title: '4. تذكّر أنك لست المخطئ',
          text: 'مهما قيل لك، فأنت تستحق الاحترام والأمان. اختلافك عن الآخرين ميزة جميلة وليست عيبًا أبدًا.',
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
          title: '1. أوقفي السخرية أو الإقصاء بثقة',
          text: 'إذا تعرّضتِ لتعليقات جارحة أو تجاهل متعمّد من مجموعة زميلات، ردّي بهدوء وحزم: «هذا الكلام غير مقبول»، وابتعدي نحو صديقات مخلصات أو أستاذة.',
        },
        {
          title: '2. احمي خصوصيتكِ وصوركِ رقميًا',
          text: 'لا تشاركي صوركِ أو أسراركِ في مجموعات دردشة غير آمنة. وإذا وصلتكِ رسائل مسيئة، احفظي لقطة شاشة وأخبري والديكِ فورًا.',
        },
        {
          title: '3. لا تصمتي بدافع الخجل',
          text: 'كثير من البنات يترددن في الحديث خوفًا من اللوم؛ تذكّري أنكِ لستِ مخطئة أبدًا، وتحدّثي مع والدتكِ أو أستاذتكِ أو مستشارة التوجيه.',
        },
        {
          title: '4. كوّني صداقات إيجابية تدعمكِ',
          text: 'ابحثي عن الصديقات اللاتي يحترمنكِ ويفرحن بنجاحكِ، وشاركي في النوادي الثقافية والعلمية بالمدرسة.',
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
          title: '1. الشجاعة هي تجنّب العراك لا الدخول فيه',
          text: 'قد يحاول البعض استفزازك بالشتم أو السخرية لتتشاجر معهم؛ حافظ على هدوئك، قل «توقف» بوضوح، وغادر المكان بأمان.',
        },
        {
          title: '2. طلب المساعدة قوة وليس ضعفًا',
          text: 'لا تلتزم الصمت لأنك تخشى أن يُقال عنك ضعيف؛ إخبار والديك أو أستاذك أو مدير المدرسة تصرف شجاع وواعٍ.',
        },
        {
          title: '3. واجه المضايقات في الساحة والملعب بأمان',
          text: 'تواجد قرب الأساتذة أو المراقبين أو مع مجموعة أصدقاء محترمين، ولا تنجرّ إلى أماكن معزولة مع من يسيء إليك.',
        },
        {
          title: '4. لا تصدّق الألقاب الساخرة',
          text: 'الألقاب الجارحة لا تقلّل من قيمتك ولا من قدراتك الدراسية أو الرياضية؛ ركّز على أهدافك وتحدث مع أسرتك.',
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
          <li>مستشار التوجيه والإرشاد المدرسي أو مدير المؤسسة.</li>
        </ul>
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
