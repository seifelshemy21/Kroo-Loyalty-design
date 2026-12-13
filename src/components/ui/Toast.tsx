import type { ToastNotice } from '../../types/lab';
import { IconAlert, IconCheck, IconClose } from '../icons/Icons';

export function Toast({
  notice,
  onDismiss,
}: {
  notice: ToastNotice | null;
  onDismiss: () => void;
}) {
  if (!notice) return null;

  return (
    <div
      className={[
        'fixed right-5 bottom-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-[14px] text-sm font-medium shadow-xl max-w-[380px]',
        notice.tone === 'error'
          ? 'bg-[#a52517] text-white'
          : 'bg-[#141214] text-[#f4f1ed]',
      ].join(' ')}
      role="status"
      aria-live="polite"
    >
      {notice.tone === 'error' ? <IconAlert size={16} /> : <IconCheck size={16} />}
      <span className="flex-1">{notice.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="opacity-75 hover:opacity-100 inline-flex"
      >
        <IconClose size={14} />
      </button>
    </div>
  );
}
