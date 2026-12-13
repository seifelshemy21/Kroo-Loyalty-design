import { useEffect, type ReactNode } from 'react';
import { IconClose } from '../icons/Icons';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  maxWidth?: number;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 520,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-[#141214]/55 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kroo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-h-[90vh] overflow-y-auto bg-white rounded-[26px] border border-[#141214]/10 shadow-xl p-6"
        style={{ maxWidth }}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2
              id="kroo-modal-title"
              className="text-xl font-bold leading-tight text-[#141214]"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-[#6f6864] mt-1">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-[34px] h-[34px] rounded-full bg-[#ece7e1] inline-flex items-center justify-center text-[#141214] shrink-0 hover:bg-[#e2dcd4] transition-colors"
          >
            <IconClose size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
