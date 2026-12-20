/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageId } from './data/siteData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { EmergencyBanner } from './components/EmergencyBanner';
import { HomePage } from './pages/HomePage';
import { VictimsPage } from './pages/VictimsPage';
import { CyberPage } from './pages/CyberPage';
import { StudentsPage } from './pages/StudentsPage';
import { ParentsPage } from './pages/ParentsPage';
import { BulliesPage } from './pages/BulliesPage';
import { AdminPage } from './pages/AdminPage';
import { LegalPage } from './pages/LegalPage';
import { PostersPage } from './pages/PostersPage';
import { QuizPage } from './pages/QuizPage';
import { ContactPage } from './pages/ContactPage';
import { BystandersPage } from './pages/BystandersPage';

const VALID_PAGES: PageId[] = [
  'home',
  'victims',
  'cyberbullying',
  'students',
  'students-girls',
  'students-boys',
  'bystanders',
  'parents',
  'bullies',
  'administration',
  'legal',
  'posters',
  'quiz',
  'contact',
];

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '') as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());

  const navigate = useCallback((page: PageId) => {
    window.location.hash = `#/${page}`;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'victims':
        return <VictimsPage onNavigate={navigate} />;
      case 'cyberbullying':
        return <CyberPage onNavigate={navigate} />;
      case 'students':
        return <StudentsPage audience="all" onNavigate={navigate} />;
      case 'students-girls':
        return <StudentsPage audience="girls" onNavigate={navigate} />;
      case 'students-boys':
        return <StudentsPage audience="boys" onNavigate={navigate} />;
      case 'bystanders':
        return <BystandersPage onNavigate={navigate} />;
      case 'parents':
        return <ParentsPage onNavigate={navigate} />;
      case 'bullies':
        return <BulliesPage onNavigate={navigate} />;
      case 'administration':
        return <AdminPage onNavigate={navigate} />;
      case 'legal':
        return <LegalPage onNavigate={navigate} />;
      case 'posters':
        return <PostersPage onNavigate={navigate} />;
      case 'quiz':
        return <QuizPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-slate-50 text-slate-700">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0F4C81] focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        انتقل إلى المحتوى الرئيسي
      </a>

      <EmergencyBanner />
      <Header currentPage={currentPage} onNavigate={navigate} />

      <div id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.main
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.main>
        </AnimatePresence>
      </div>

      <Footer onNavigate={navigate} />
    </div>
  );
}
