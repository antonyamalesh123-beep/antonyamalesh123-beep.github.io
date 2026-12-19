import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Brief engineering circuit boot animation that respects reduced-motion preferences
 * and never blocks user interaction longer than ~650ms.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(
      () => {
        setVisible(false);
        onComplete();
      },
      prefersReduced ? 80 : 620
    );

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#071426] text-white"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-4">
            <svg width="72" height="72" viewBox="0 0 64 64" fill="none" className="drop-shadow-sm">
              <rect
                x="4"
                y="4"
                width="56"
                height="56"
                rx="14"
                fill="#0B1D36"
                stroke="#155EEF"
                strokeWidth="2"
              />
              <motion.path
                d="M21 42L29.5 22L38 42M24 36H35"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="43"
                cy="24"
                r="3"
                fill="#38BDF8"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.25, duration: 0.2 }}
              />
            </svg>
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-[#38BDF8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              <span>ANTONY AMALESH J // ECE</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
