import { useId, type ReactNode } from 'react';
import { IconChevronRight } from '../icons/Icons';
import { Badge, type BadgeTone } from './Badge';

interface DisclosureSectionProps {
  title: string;
  description?: string;
  badgeLabel?: string;
  badgeTone?: BadgeTone;
  open: boolean;
  onToggle: () => void;
  disabled?: boolean;
  children: ReactNode;
}

/**
 * Calm, accessible progressive-disclosure container for optional form groups.
 */
export function DisclosureSection({
  title,
  description,
  badgeLabel,
  badgeTone = 'neutral',
  open,
  onToggle,
  disabled = false,
  children,
}: DisclosureSectionProps) {
  const autoId = useId();
  const triggerId = `${autoId}-trigger`;
  const panelId = `${autoId}-panel`;

  return (
    <div className="rounded-token-lg border border-token-default bg-surface-subtle overflow-hidden">
      <button
        id={triggerId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        disabled={disabled}
        onClick={onToggle}
        className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors hover:bg-surface-muted/60 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-ink">{title}</span>
            {badgeLabel && <Badge tone={badgeTone}>{badgeLabel}</Badge>}
          </div>
          {description && (
            <div className="text-xs text-ink-muted mt-0.5 leading-snug">
              {description}
            </div>
          )}
        </div>

        <IconChevronRight
          size={18}
          className={[
            'text-ink-secondary shrink-0 transition-transform duration-150',
            open ? 'rotate-90' : 'rotate-0',
          ].join(' ')}
        />
      </button>

      {open && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={triggerId}
          className="border-t border-token-subtle bg-surface p-4 sm:p-5 flex flex-col gap-5"
        >
          {children}
        </div>
      )}
    </div>
  );
}
