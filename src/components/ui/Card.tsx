import type { HTMLAttributes, ReactNode } from 'react';

export type CardVariant =
  | 'default'
  | 'elevated'
  | 'subtle'
  | 'tinted'
  | 'terracotta'
  | 'charcoal';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  interactive?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: 'bg-surface border border-token-subtle shadow-token-xs',
  elevated: 'bg-surface border border-token-subtle shadow-token-sm',
  subtle: 'bg-surface-subtle border border-token-subtle',
  tinted: 'bg-surface-tint border border-token-accent',
  terracotta: 'bg-brand-terracotta text-ink border border-white/15 shadow-token-sm',
  charcoal: 'bg-surface-dark text-on-dark border border-white/10 shadow-token-sm',
};

export function Card({
  variant = 'default',
  interactive = false,
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        'rounded-[20px] p-5 relative overflow-hidden transition duration-150',
        VARIANT_CLASSES[variant],
        interactive ? 'hover:border-token-strong hover:shadow-token-md' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}
