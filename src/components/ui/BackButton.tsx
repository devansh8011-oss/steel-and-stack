import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { SECTION_JUMP_EVENT, takeSpot } from '../../utils/sectionJump';

// Real pages other than home (keep in step with the routes in App.tsx).
// Any other path is the 404 page, which has its own buttons, so Back is hidden there.
const SUB_PAGES = ['/contact', '/terms', '/privacy', '/cookie-policy', '/refund-policy'];

/**
 * Floating "Back" pill shown on every page except the 404:
 * - on sub-pages like /privacy it goes back to the previous page (or home);
 * - on the home page it appears after a jump to a section (any /#thing) and
 *   returns the visitor to where they were before the jump.
 */
export const BackButton: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [jumped, setJumped] = useState(false);

  const path = location.pathname.replace(/\/+$/, '') || '/';
  const isHome = path === '/';
  const isSubPage = SUB_PAGES.includes(path);

  useEffect(() => {
    const sync = () => setJumped(Boolean(window.location.hash));
    const onJump = () => setJumped(true);
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    window.addEventListener(SECTION_JUMP_EVENT, onJump);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
      window.removeEventListener(SECTION_JUMP_EVENT, onJump);
    };
  }, [location.pathname, location.hash]);

  const visible = isSubPage || (isHome && jumped);

  const goBack = () => {
    const spot = takeSpot();
    setJumped(false);

    // Came here by jumping from somewhere: return to that exact spot
    if (spot) {
      // Drop the #hash without triggering the router's scroll-to-top
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      if (spot.path !== window.location.pathname) {
        navigate(spot.path);
        // Wait for the previous page to render, then restore its scroll position
        setTimeout(() => window.scrollTo({ top: spot.y, behavior: 'instant' }), 120);
      } else {
        window.scrollTo({ top: spot.y, behavior: 'smooth' });
      }
      return;
    }

    // Sub-page: go to the previous page in this site, or home if the visitor arrived here directly
    if (isSubPage) {
      const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
      if (idx > 0) navigate(-1);
      else navigate('/');
      return;
    }

    // Home page opened on a #link: back to the top
    window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={goBack}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          aria-label="Go back"
          className="dark group fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-50 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0F1C]/90 backdrop-blur-xl pl-3 pr-4 py-2.5 text-sm font-medium text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)] hover:border-brand-orange-500/50 transition-colors"
        >
          <span className="w-7 h-7 rounded-full bg-brand-orange-500 flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-0.5">
            <ArrowLeft className="w-4 h-4" />
          </span>
          Back
        </motion.button>
      )}
    </AnimatePresence>
  );
};
