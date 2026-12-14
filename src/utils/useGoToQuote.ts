import { useLocation, useNavigate } from 'react-router-dom';
import { rememberSpot } from './sectionJump';

/**
 * Takes the visitor to the "Get a Quote" form, like the navbar's Get a Quote link:
 * on the home page it scrolls to the form; elsewhere it opens the home page at the form.
 */
export function useGoToQuote() {
  const location = useLocation();
  const navigate = useNavigate();

  return (e?: React.MouseEvent) => {
    e?.preventDefault();
    rememberSpot();
    const el = document.getElementById('contact') || document.getElementById('quote-terminal');
    if (location.pathname === '/' && el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', '#contact');
    } else {
      navigate('/#contact');
    }
  };
}
