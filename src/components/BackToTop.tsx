import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Floating accessible Back-to-Top button shown after scrolling past the hero.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#0B1E38]/90 text-[#38BDF8] shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:bg-[#155EEF] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] sm:bottom-6 sm:right-6 sm:h-11 sm:w-11"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
