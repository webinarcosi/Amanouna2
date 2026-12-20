import { NAV_ITEMS, PageId } from '../data/siteData';
import { EthicalDisclaimer } from './EthicalDisclaimer';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      <EthicalDisclaimer />
      <footer className="bg-[#0F4C81] text-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-7 lg:flex-row lg:items-center">
            <div>
              <div className="font-display text-lg font-extrabold text-white">
                معًا ضد التنمر المدرسي في الجزائر
              </div>
              <p className="mt-1 text-sm text-slate-300">
                منصة توعوية متعددة الصفحات من أجل مدارس جزائرية آمنة يسودها الاحترام والتعاون.
              </p>
            </div>

            <nav aria-label="روابط التذييل" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#/${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="whitespace-nowrap text-slate-200 transition-colors hover:text-white hover:underline"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#/quiz"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('quiz');
                }}
                className="whitespace-nowrap text-slate-200 transition-colors hover:text-white hover:underline"
              >
                اختبر معلوماتك
              </a>
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="whitespace-nowrap text-slate-200 transition-colors hover:text-white hover:underline"
              >
                اتصل بنا
              </a>
            </nav>
          </div>

          <div className="flex flex-col justify-between gap-3 pt-5 text-sm text-slate-300 sm:flex-row sm:items-center">
            <span>مشروع توعوي لمكافحة التنمر المدرسي في الجزائر</span>
            <span>الاحترام والتضامن مسؤوليتنا جميعًا</span>
          </div>
        </div>
      </footer>
    </>
  );
}
