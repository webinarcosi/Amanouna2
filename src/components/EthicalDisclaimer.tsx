import { ShieldCheck } from 'lucide-react';

export function EthicalDisclaimer() {
  return (
    <div
      role="region"
      aria-label="تنبيه وإخلاء مسؤولية أخلاقي"
      className="border-t border-slate-200 bg-slate-100/80 py-6 text-slate-600"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
            <h3 className="font-display font-bold text-slate-900">
              إخلاء مسؤولية وتنبيه أخلاقي وتربوي (Disclaimer)
            </h3>
            <ul className="list-disc space-y-1 pr-4 text-slate-600">
              <li>
                <strong>لا يقدم الموقع أي تشخيص طبي أو نفسي:</strong> المحتويات المنشورة ذات طابع توعوي وإرشادي بحت ولا تُغني عن التقييم المهني المتخصص.
              </li>
              <li>
                <strong>ليس بديلًا عن المختصين أو الجهات الرسمية:</strong> لا يعوض هذا الدليل التدخل المباشر للأخصائي النفسي، الطبيب المعالج، المساعد الاجتماعي، أو السلطات الأمنية والقضائية المختصة في حالات الخطر.
              </li>
              <li>
                <strong>مراجعة الخبراء:</strong> يُوصى دائمًا بمراجعة واعتماد المحتويات الإرشادية من طرف الأخصائيين النفسيين المدرسيين، الأساتذة المربين، والخبراء القانونيين في الجزائر لضمان دقتها ومواءمتها للواقع الميداني.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
