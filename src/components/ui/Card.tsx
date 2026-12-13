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
  default: 'bg-white border border-[#141214]/10 shadow-xs',
  elevated: 'bg-white border border-[#141214]/10 shadow-sm',
  subtle: 'bg-[#faf8f5] border border-[#141214]/10',
  tinted: 'bg-[#f8ebe5] border border-[#a52517]/25',
  terracotta: 'bg-[#e4562e] text-white border border-white/15 shadow-sm',
  charcoal: 'bg-[#141214] text-[#f4f1ed] border border-white/10 shadow-sm',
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
        interactive ? 'cursor-pointer hover:border-[#141214]/25 hover:shadow-md' : '',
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
