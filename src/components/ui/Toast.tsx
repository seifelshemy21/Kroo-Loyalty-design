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

  const isError = notice.tone === 'error';

  return (
    <div
      className={[
        'fixed right-4 left-4 sm:left-auto sm:right-5 bottom-[82px] md:bottom-6 z-50 flex items-center gap-3 px-4 py-3 rounded-token-lg text-sm font-medium shadow-token-lg sm:max-w-[400px]',
        isError ? 'bg-status-error-solid text-on-accent' : 'bg-surface-dark text-on-dark',
      ].join(' ')}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
    >
      <span className="shrink-0">
        {isError ? <IconAlert size={17} /> : <IconCheck size={17} />}
      </span>
      <span className="flex-1 min-w-0">{notice.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="w-11 h-11 -mr-2 rounded-full inline-flex items-center justify-center opacity-85 hover:opacity-100 hover:bg-surface/10 transition-colors shrink-0"
      >
        <IconClose size={15} />
      </button>
    </div>
  );
}
