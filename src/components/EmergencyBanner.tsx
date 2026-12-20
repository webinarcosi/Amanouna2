import { useState } from 'react';
import { PhoneCall, AlertTriangle, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

export function EmergencyBanner() {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      aria-label="مساعدة فورية وطارئة"
      className="bg-gradient-to-r from-red-600 via-orange-600 to-[#EA580C] text-white shadow-md transition-all"
    >
      <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white animate-pulse">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-extrabold sm:text-base">
                  أحتاج للمساعدة الآن (J’ai besoin d’aide maintenant)
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold text-white/95">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  <span>أرقام طوارئ رسمية ومتحقق منها (ديسمبر 2026)</span>
                </span>
              </div>
              <p className="text-xs text-white/90 hidden sm:block">
                إذا كنت تتعرض للتنمر أو الخطر حالياً، اتصل فوراً بالخطوط الساخنة المجانية المتاحة 24 ساعة / 7 أيام في الجزائر.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="tel:1111"
              dir="ltr"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 font-display text-sm font-extrabold text-red-700 shadow-sm transition-colors hover:bg-red-50 tabular-nums"
              title="الرقم الأخضر الوطني لحماية الطفولة"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>ألو طفولة: 1111</span>
            </a>

            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 font-display text-xs font-bold text-white transition-colors hover:bg-white/25 cursor-pointer"
            >
              <span>{expanded ? 'إخفاء الأرقام' : 'جميع أرقام الطوارئ'}</span>
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-white/20 pt-3 sm:grid-cols-3 text-xs sm:text-sm">
            <div className="rounded-lg bg-black/15 p-2.5">
              <span className="font-bold block text-white/90">حماية الطفولة (ONPPE)</span>
              <div className="mt-1 flex items-center justify-between">
                <span>الرقم الأخضر المجاني</span>
                <a href="tel:1111" dir="ltr" className="font-extrabold text-amber-200 hover:underline tabular-nums">
                  1111
                </a>
              </div>
            </div>

            <div className="rounded-lg bg-black/15 p-2.5">
              <span className="font-bold block text-white/90">الأمن الوطني (الشرطة)</span>
              <div className="mt-1 flex items-center justify-between">
                <span>النجدة والتبليغ الفوري</span>
                <div className="flex gap-2">
                  <a href="tel:1548" dir="ltr" className="font-extrabold text-amber-200 hover:underline tabular-nums">1548</a>
                  <span>/</span>
                  <a href="tel:104" dir="ltr" className="font-extrabold text-amber-200 hover:underline tabular-nums">104</a>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-black/15 p-2.5">
              <span className="font-bold block text-white/90">قيادة الدرك الوطني</span>
              <div className="mt-1 flex items-center justify-between">
                <span>الرقم الأخضر للنجدة</span>
                <a href="tel:1055" dir="ltr" className="font-extrabold text-amber-200 hover:underline tabular-nums">
                  1055
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
