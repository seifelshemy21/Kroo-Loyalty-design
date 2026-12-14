import type { HTMLAttributes, ReactNode } from 'react';

export type CardVariant =
  | 'default'
  | 'elevated'
  | 'subtle'
  | 'tinted'
  | 'terracotta'
  | 'charcoal';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: 'bg-surface border border-token-subtle shadow-token-xs',
  elevated: 'bg-surface border border-token-default shadow-token-sm',
  subtle: 'bg-surface-subtle border border-token-subtle',
  tinted: 'bg-surface-tint border border-token-accent',
  terracotta: 'bg-accent-primary text-ink border border-token-subtle shadow-token-sm',
  charcoal: 'bg-surface-dark text-on-dark border border-on-dark-subtle shadow-token-sm',
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-3 sm:p-4',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-6',
};

export function Card({
  variant = 'default',
  padding,
  interactive = false,
  className = '',
  children,
  ...rest
}: CardProps) {
  const hasExplicitPadding = /\bp-(0|\[|\d)/.test(className);
  const resolvedPadding =
    padding !== undefined
      ? PADDING_CLASSES[padding]
      : hasExplicitPadding
        ? ''
        : PADDING_CLASSES.md;

  return (
    <div
      className={[
        'rounded-token-lg relative overflow-hidden transition duration-150',
        resolvedPadding,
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
