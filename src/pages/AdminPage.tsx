import { PageId } from '../data/siteData';
import { PageFooterNav } from '../components/PageFooterNav';

interface AdminPageProps {
  onNavigate: (page: PageId) => void;
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const protocolSteps = [
    {
      num: '01',
      title: 'الاستقبال الآمن والسرّي للضحية',
      desc: 'الاستماع إلى التلميذ المتضرر على انفراد لتفادي إحراجه، تصديق مشاعره وطمأنته بأن المدرسة تحميه، وتدوين الوقائع بموضوعية.',
    },
    {
      num: '02',
      title: 'التدخل الفوري والحازم لإيقاف الأذى',
      desc: 'إيقاف السلوك المؤذي فور ملاحظته أو التبليغ عنه في القسم أو الساحة أو الممرات، مع توفير مرافقة وقائية للتلميذ المتضرر.',
    },
    {
      num: '03',
      title: 'التنسيق مع مستشار التوجيه والأولياء',
      desc: 'عقد لقاءات تربوية منفصلة مع أولياء الطرفين، وإشراك مستشار التوجيه والإرشاد المدرسي لمرافقة الضحية نفسيًا وتقويم سلوك القائم بالتنمر.',
    },
    {
      num: '04',
      title: 'الوقاية الدائمة في المؤسسة التربوية',
      desc: 'إشراك التلاميذ في ميثاق احترام صفي، تعزيز المراقبة التربوية الودية في الساحات، وتنظيم ورشات وأنشطة ثقافية ورياضية جامعة.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-sm font-bold text-teal-700">المؤسسة التربوية والطاقم الإداري</p>
        <h1 className="mb-4 font-display text-3xl font-extrabold text-[#0F4C81] sm:text-4xl">
          فضاء الإدارة والأساتذة
        </h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          يمثل مدير المؤسسة والأساتذة ومستشار التوجيه والإرشاد المدرسي الركيزة الأساسية لترسيخ مناخ مدرسي آمن ومستقر يحمي جميع التلاميذ في المدرسة الجزائرية.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {protocolSteps.map((step) => (
          <div key={step.num} className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0F4C81] font-display text-base font-extrabold text-white tabular-nums">
              {step.num}
            </div>
            <div>
              <h2 className="mb-1.5 font-display text-lg font-bold text-[#0F4C81]">{step.title}</h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-sky-50 p-6">
        <div>
          <h2 className="font-display text-lg font-extrabold text-[#0F4C81]">
            ملصقات جاهزة للتعليق في المؤسسات التربوية
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            يمكن للإدارة والأساتذة تحميل الملصقات التوعوية من معرض الملصقات واستخدامها في الحملات المدرسية.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('posters')}
          className="rounded-lg bg-[#EA580C] px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-[#C2410C] cursor-pointer"
        >
          تصفّح وحمّل الملصقات
        </button>
      </div>

      <PageFooterNav
        prevPage={{ id: 'bullies', label: 'المتنمرون' }}
        nextPage={{ id: 'posters', label: 'الملصقات والأنيميشن' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
