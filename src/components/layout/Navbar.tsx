import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '../../config/site';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useGoToQuote } from '../../utils/useGoToQuote';
import { rememberSpot } from '../../utils/sectionJump';

// "How It Works" stays in the site config (the footer uses it) but is left out of the navbar
const NAV_LINKS = SITE_CONFIG.navLinks.filter((link) => link.href !== '#process');

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.replace('#', '');
      const el =
        document.getElementById(targetId) ||
        (targetId === 'contact' ? document.getElementById('quote-terminal') : null);
      rememberSpot();
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', href);
      } else if (location.pathname !== '/') {
        navigate(`/${href}`);
      }
      return;
    }
    if (href === '/' && location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToQuote = useGoToQuote();
  const startProject = (e: React.MouseEvent) => {
    setIsOpen(false);
    goToQuote(e);
  };

  return (
    // `dark` forces the navbar into its charcoal glass styling in both themes
    <header className="dark fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl border transition-all duration-500 ${
          scrolled || isOpen
            ? 'bg-[#0A0F1C]/85 border-white/10 backdrop-blur-xl shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]'
            : 'bg-[#0A0F1C]/40 border-white/[0.06] backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between h-14 sm:h-16 pl-3 pr-2 sm:pl-4 sm:pr-3">
          {/* Brand */}
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center gap-2.5 group focus:outline-none rounded"
            aria-label="Steel & Stack Home"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg bg-white p-1 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105 flex-shrink-0">
              <img
                src="/logo-mark.png"
                alt="Steel & Stack logo mark"
                className="w-full h-full object-contain"
                width={36}
                height={36}
                loading="eager"
                decoding="async"
              />
            </div>
            <span className="whitespace-nowrap text-sm sm:text-[15px] font-bold tracking-[0.14em] text-white uppercase leading-none font-display">
              Steel <span className="text-brand-orange-500">&amp;</span> Stack
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden xl:flex items-center" onMouseLeave={() => setHovered(null)}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => setHovered(link.href)}
                className="relative whitespace-nowrap px-3.5 py-2 text-[13px] font-medium text-slate-300 hover:text-white transition-colors"
              >
                {hovered === link.href && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-lg bg-white/[0.08]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={startProject}
              className="group relative hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 overflow-hidden rounded-xl bg-brand-orange-500 hover:bg-brand-orange-600 px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(234,88,12,0.8)] transition-colors"
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 blur-md opacity-0 group-hover:opacity-100 group-hover:animate-shine" />
              <span className="relative">Start a project</span>
              <ArrowUpRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="xl:hidden overflow-hidden border-t border-white/10"
            >
              <div className="px-3 pt-3 pb-4 space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.05 }}
                    onClick={(e) => {
                      handleNavClick(e, link.href);
                      setIsOpen(false);
                    }}
                    className="flex items-center justify-between px-3 py-3 rounded-xl text-[15px] font-medium text-slate-200 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="w-4 h-4 text-slate-500" />
                  </motion.a>
                ))}
                <button
                  type="button"
                  onClick={startProject}
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange-500 hover:bg-brand-orange-600 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  Start a project
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};
