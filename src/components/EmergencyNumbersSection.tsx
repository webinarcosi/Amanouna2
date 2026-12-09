import { PhoneCall, ShieldAlert, Building2 } from 'lucide-react';

interface EmergencyNumbersSectionProps {
  compact?: boolean;
}

export function EmergencyNumbersSection({ compact = false }: EmergencyNumbersSectionProps) {
  return (
    <section
      aria-labelledby="emergency-numbers-heading"
      className={compact ? 'mt-8' : 'my-10'}
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-orange-50/70 px-6 py-5 sm:px-8">
          <div className="flex items-center gap-2.5 text-sm font-bold text-[#EA580C]">
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            <span>أرقام رسمية للمساعدة والتبليغ في الجزائر</span>
          </div>
          <h2
            id="emergency-numbers-heading"
            className="mt-1 font-display text-xl font-extrabold text-[#0F4C81] sm:text-2xl"
          >
            أرقام الطوارئ التي يمكن للتلميذ أو الولي الاتصال بها عند التعرض للتنمر
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            في حالة الخطر أو الأذى المتكرر، لا تتردد في إخبار بالغ موثوق أو الاتصال مباشرة بالأرقام الوطنية المجانية المتاحة على مدار الساعة.
          </p>
        </div>

        <div className="divide-y divide-slate-200 px-6 sm:px-8">
          {/* Emergency Numbers Row */}
          <div className="grid grid-cols-1 gap-6 py-6 md:grid-cols-3">
            <div className="flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-teal-700">
                  الهيئة الوطنية لحماية وترقية الطفولة (ONPPE)
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                  الرقم الأخضر لحماية الطفولة (ألو طفولة)
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  خلية استماع متخصصة للأطفال والأولياء للتبليغ وطلب المساعدة بسريّة تامة (24/24 ساعة).
                </p>
              </div>
              <a
                href="tel:1111"
                dir="ltr"
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2 font-display text-lg font-extrabold text-white transition-colors hover:bg-[#0F766E] tabular-nums"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>1111</span>
              </a>
            </div>

            <div className="flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#0F4C81]">
                  المديرية العامة للأمن الوطني (الشرطة)
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                  رقم النجدة والتبليغ للأمن الوطني
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  للتدخل السريع وحماية التلاميذ في محيط المؤسسات التربوية أو حالات التهديد (24/24 ساعة).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="tel:1548"
                  dir="ltr"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C81] px-4 py-2 font-display text-base font-extrabold text-white transition-colors hover:bg-[#1D63B8] tabular-nums"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>1548</span>
                </a>
                <a
                  href="tel:104"
                  dir="ltr"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 font-display text-base font-extrabold text-[#0F4C81] transition-colors hover:bg-sky-50 tabular-nums"
                >
                  <span>104</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#0F4C81]">قيادة الدرك الوطني</p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                  الرقم الأخضر للدرك الوطني
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  للتبليغ عن أي اعتداء أو مضايقة أو تهديد في المناطق الحضرية والريفية (24/24 ساعة).
                </p>
              </div>
              <a
                href="tel:1055"
                dir="ltr"
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#0F4C81] px-4 py-2 font-display text-base font-extrabold text-white transition-colors hover:bg-[#1D63B8] tabular-nums"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>1055</span>
              </a>
            </div>
          </div>

          {/* Official UNESCO Algeria Institutional Contact */}
          <div className="flex flex-col justify-between gap-4 py-5 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0F4C81]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#0F4C81]">
                  اللجنة الوطنية الجزائرية للتربية والعلوم والثقافة (اليونسكو — UNESCO الجزائر)
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  للتواصل المؤسسي والمبادرات التربوية ضد العنف والتنمر المدرسي (في حالات الطوارئ يُرجى الاتصال بالرقم 1111).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="tel:+21323515059"
                dir="ltr"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-display text-sm font-bold text-[#0F4C81] transition-colors hover:bg-sky-50 tabular-nums"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>+213 23 51 50 59</span>
              </a>
              <a
                href="tel:+21323515061"
                dir="ltr"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-display text-sm font-bold text-[#0F4C81] transition-colors hover:bg-sky-50 tabular-nums"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>+213 23 51 50 61</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
