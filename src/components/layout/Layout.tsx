import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from '../ui/ScrollProgress';
import { AIChatbot } from '../chat/AIChatbot';
import { CookieBanner } from '../ui/CookieBanner';
import { BackButton } from '../ui/BackButton';

export const Layout: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const id = hash.replace('#', '');
        const element =
          document.getElementById(id) ||
          (id === 'contact' ? document.getElementById('quote-terminal') : null);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F2EF] dark:bg-[#070B14] text-slate-900 dark:text-white selection:bg-brand-orange-500 selection:text-white relative">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1 relative z-10">
        {/* The navbar floats over the home hero; other pages get a charcoal strip to sit on */}
        {pathname !== '/' && (
          <div aria-hidden="true" className="relative h-24 sm:h-28 bg-ink grain border-b border-white/5" />
        )}
        <Outlet />
      </main>
      <Footer />
      <BackButton />
      <AIChatbot />
      <CookieBanner />
    </div>
  );
};
