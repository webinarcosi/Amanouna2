import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Shield, X } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../data/siteData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<PageId | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        setOpenDropdown(null);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setDrawerOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-base font-extrabold text-[#0F4C81] lg:text-lg"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F4C81] text-white lg:h-8 lg:w-8">
            <Shield className="h-4 w-4 text-teal-300" aria-hidden="true" />
          </span>
          <span>معًا ضد التنمر</span>
        </a>

        {/* Zone 2: Single-line Page Navigation Links with Sub-menus */}
        <nav ref={navRef} aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-2.5 lg:gap-4">
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isActive =
              currentPage === item.id ||
              (hasChildren && item.children!.some((child) => child.id === currentPage));

            if (hasChildren && item.children) {
              const isOpen = openDropdown === item.id;
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                    className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap border-b-2 py-1.5 text-xs font-bold transition-colors lg:text-[13.5px] cursor-pointer ${
                      isActive
                        ? 'border-teal-600 text-[#0F4C81]'
                        : 'border-transparent text-slate-600 hover:border-teal-400 hover:text-[#0F4C81]'
                    }`}
                  >
                    <span>{item.navLabel}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      aria-label={`القائمة الفرعية لـ ${item.label}`}
                      className="absolute right-0 top-full z-50 pt-1.5"
                    >
                      <div className="min-w-[210px] rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
                        {item.children.map((sub) => {
                          const subActive = currentPage === sub.id;
                          return (
                            <a
                              key={sub.id}
                              role="menuitem"
                              href={`#/${sub.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleLinkClick(sub.id);
                              }}
                              className={`block rounded-lg px-3 py-2 text-right transition-colors ${
                                subActive
                                  ? 'bg-sky-50 text-[#0F4C81]'
                                  : 'text-slate-700 hover:bg-slate-50 hover:text-[#0F4C81]'
                              }`}
                            >
                              <div className="font-display text-xs font-bold lg:text-sm">
                                {sub.label}
                              </div>
                              <div className="text-[11px] text-slate-500">{sub.desc}</div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                title={item.label}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1.5 text-xs font-bold transition-colors lg:text-[13.5px] ${
                  isActive
                    ? 'border-teal-600 text-[#0F4C81]'
                    : 'border-transparent text-slate-600 hover:border-teal-400 hover:text-[#0F4C81]'
                }`}
              >
                {item.navLabel}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleLinkClick('quiz')}
            className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-lg bg-[#EA580C] px-3.5 py-2 font-display text-xs font-bold text-white transition-colors hover:bg-[#C2410C] lg:px-4 lg:text-sm cursor-pointer"
          >
            اختبر معلوماتك
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'إغلاق قائمة الصفحات' : 'فتح قائمة الصفحات'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800 md:hidden cursor-pointer"
          >
            {drawerOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden"
        >
          <nav aria-label="قائمة الصفحات">
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#/${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`block rounded-lg px-4 py-2.5 font-display text-sm font-bold transition-colors ${
                        isActive
                          ? 'bg-sky-50 text-[#0F4C81]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </a>
                    {item.children && (
                      <ul className="mt-1 space-y-1 pr-4 border-r border-slate-200 mr-4">
                        {item.children.map((sub) => (
                          <li key={sub.id}>
                            <a
                              href={`#/${sub.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleLinkClick(sub.id);
                              }}
                              className={`block rounded-md px-3 py-1.5 font-display text-xs font-bold transition-colors ${
                                currentPage === sub.id
                                  ? 'bg-sky-50 text-[#0F4C81]'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {sub.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
              <li>
                <a
                  href="#/quiz"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('quiz');
                  }}
                  className="block rounded-lg px-4 py-2.5 font-display text-sm font-bold text-[#EA580C] hover:bg-orange-50"
                >
                  اختبر معلوماتك
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('contact');
                  }}
                  className="block rounded-lg px-4 py-2.5 font-display text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  اتصل بنا
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
