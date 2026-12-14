import type { ReactNode } from 'react';
import type { TierName } from '../../types/api';

export type BadgeTone =
  | 'neutral'
  | 'terracotta'
  | 'moss'
  | 'mineral'
  | 'saffron'
  | 'apricot'
  | 'clay'
  | 'umber'
  | 'dark';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-surface-muted text-ink-secondary border-transparent',
  terracotta: 'bg-surface-tint text-accent border-token-accent',
  moss: 'bg-[#eef4ec] text-[#35582a] border-[#7ea172]/35',
  mineral: 'bg-[#ebf1f6] text-[#1c4263] border-[#26547c]/30',
  saffron: 'bg-[#fdf5e6] text-[#7b4f08] border-[#f6b33c]/45',
  apricot: 'bg-[#fdf5e6] text-[#7b4f08] border-[#f6b33c]/45',
  clay: 'bg-[#f9ebe9] text-accent border-[#a52517]/30',
  umber: 'bg-[#f9ebe9] text-accent border-[#a52517]/30',
  dark: 'bg-surface-dark text-on-dark border-transparent',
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

const TIER_TONES: Record<TierName, BadgeTone> = {
  Visitor: 'neutral',
  Resident: 'apricot',
  Collaborator: 'moss',
  Visionary: 'mineral',
};

const TIER_DOT_CLASS: Record<TierName, string> = {
  Visitor: 'bg-[#b9b3ad]',
  Resident: 'bg-[#f2a36b]',
  Collaborator: 'bg-[#7ea172]',
  Visionary: 'bg-[#26547c]',
};

export function TierBadge({ tier }: { tier: TierName }) {
  return (
    <Badge tone={TIER_TONES[tier]}>
      <span
        className={`w-[7px] h-[7px] rounded-full inline-block ${TIER_DOT_CLASS[tier]}`}
        aria-hidden="true"
      />
      {tier}
    </Badge>
  );
}
