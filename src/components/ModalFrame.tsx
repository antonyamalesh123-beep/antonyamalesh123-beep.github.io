import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalFrameProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

/**
 * Shared accessible modal shell providing Escape-to-close, backdrop click dismissal,
 * and background scroll locking across Project, Certificate, and Resume viewers.
 */
export function ModalFrame({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-5xl',
  children,
}: ModalFrameProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071426]/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`flex max-h-[92vh] w-full ${maxWidthClass} flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-[#1E3B63] dark:bg-[#0B1B33]`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-[#1D3557] sm:px-6">
          <div>
            <h3
              id="modal-heading"
              className="font-display text-lg font-bold text-[#071426] dark:text-white sm:text-xl"
            >
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 text-xs font-medium text-[#155EEF] dark:text-[#38BDF8]">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#EF4444] hover:text-[#EF4444] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] dark:border-[#1D3557] dark:text-slate-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
