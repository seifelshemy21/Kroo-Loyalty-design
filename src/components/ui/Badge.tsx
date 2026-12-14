import type { ReactNode } from 'react';
import type { TierName } from '../../types/api';

export type BadgeTone =
  | 'neutral'
  | 'accent'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'dark';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-surface-muted text-ink-secondary border-transparent',
  accent: 'bg-surface-tint text-accent border-token-accent',
  success: 'bg-status-success-bg text-status-success-text border-status-success-border',
  warning: 'bg-status-warning-bg text-status-warning-text border-status-warning-border',
  error: 'bg-status-error-bg text-status-error-text border-status-error-border',
  info: 'bg-status-info-bg text-status-info-text border-status-info-border',
  dark: 'bg-surface-dark text-on-dark border-on-dark-subtle',
};

export function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold leading-tight border whitespace-nowrap',
        TONE_CLASSES[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  );
}

const TIER_DOT_CLASS: Record<TierName, string> = {
  Visitor: 'bg-tier-visitor',
  Resident: 'bg-tier-resident',
  Collaborator: 'bg-tier-collaborator',
  Visionary: 'bg-tier-visionary',
};

/**
 * Calm editorial tier pill: neutral surface paired with a 7px brand tier indicator dot.
 */
export function TierBadge({ tier }: { tier: TierName }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold leading-tight border whitespace-nowrap bg-surface-subtle text-ink border-token-default">
      <span
        className={`w-[7px] h-[7px] rounded-full inline-block shrink-0 ${TIER_DOT_CLASS[tier]}`}
        aria-hidden="true"
      />
      <span>{tier}</span>
    </span>
  );
}
