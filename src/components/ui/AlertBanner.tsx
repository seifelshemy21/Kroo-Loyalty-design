import type { ReactNode } from 'react';
import { IconAlert, IconCheck } from '../icons/Icons';

export type AlertBannerTone = 'error' | 'success' | 'info' | 'warning';

interface AlertBannerProps {
  tone: AlertBannerTone;
  title?: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<AlertBannerTone, string> = {
  error: 'bg-status-error-bg border-status-error-border text-status-error-text',
  success: 'bg-status-success-bg border-status-success-border text-status-success-text',
  info: 'bg-status-info-bg border-status-info-border text-status-info-text',
  warning: 'bg-status-warning-bg border-status-warning-border text-status-warning-text',
};

export function AlertBanner({
  tone,
  title,
  children,
  icon,
  className = '',
}: AlertBannerProps) {
  const isError = tone === 'error';
  const defaultIcon =
    tone === 'success' ? (
      <IconCheck size={16} className="shrink-0 mt-0.5" />
    ) : tone === 'error' || tone === 'warning' ? (
      <IconAlert size={16} className="shrink-0 mt-0.5" />
    ) : null;

  const resolvedIcon = icon !== undefined ? icon : defaultIcon;

  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={[
        'p-3.5 rounded-token-md border text-xs sm:text-sm flex items-start gap-2.5',
        TONE_CLASSES[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {resolvedIcon}
      <div className="min-w-0 flex-1">
        {title && <div className="font-bold text-ink mb-0.5">{title}</div>}
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
