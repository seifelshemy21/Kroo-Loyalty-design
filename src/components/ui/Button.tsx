import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'ghost' | 'subtle';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-umber text-white border-transparent hover:bg-[#8a1e12]',
  secondary:
    'bg-surface text-ink border-token-default hover:bg-surface-subtle hover:border-token-strong',
  dark:
    'bg-surface-dark text-on-dark border-transparent hover:bg-[#272427]',
  ghost:
    'bg-transparent text-accent border-transparent hover:bg-surface-tint',
  subtle:
    'bg-surface-muted text-ink border-transparent hover:bg-[#e2dcd4]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 text-xs',
  md: 'min-h-[44px] px-[18px] text-sm',
  lg: 'min-h-[48px] px-[22px] text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  disabled,
  children,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={[
        'inline-flex items-center justify-center gap-2 font-semibold rounded-[10px] border whitespace-nowrap transition-colors duration-150',
        'disabled:bg-surface-muted disabled:text-ink-muted disabled:border-token-subtle disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {loading ? (
        <span
          className="w-[15px] h-[15px] rounded-full border-2 border-current border-t-transparent animate-spin inline-block"
          aria-hidden="true"
        />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!loading && rightIcon}
    </button>
  );
}
