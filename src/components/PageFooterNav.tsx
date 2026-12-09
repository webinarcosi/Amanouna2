import { PageId } from '../data/siteData';
import { ArrowLeft } from 'lucide-react';

interface PageFooterNavProps {
  prevPage?: { id: PageId; label: string };
  nextPage?: { id: PageId; label: string };
  onNavigate: (page: PageId) => void;
}

export function PageFooterNav({ prevPage, nextPage, onNavigate }: PageFooterNavProps) {
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-8">
      <div>
        {prevPage && (
          <button
            type="button"
            onClick={() => onNavigate(prevPage.id)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-display text-sm font-bold text-[#0F4C81] transition-colors hover:bg-sky-50 cursor-pointer"
          >
            <span>الصفحة السابقة: {prevPage.label}</span>
          </button>
        )}
      </div>

      <div>
        {nextPage && (
          <button
            type="button"
            onClick={() => onNavigate(nextPage.id)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C81] px-5 py-2.5 font-display text-sm font-bold text-white transition-colors hover:bg-[#1D63B8] cursor-pointer"
          >
            <span>التالي: {nextPage.label}</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
