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
    'bg-[#e4562e] text-white border-transparent hover:bg-[#d24822]',
  secondary:
    'bg-white text-[#141214] border-[#141214]/15 hover:bg-[#faf8f5] hover:border-[#141214]/25',
  dark:
    'bg-[#141214] text-[#f4f1ed] border-transparent hover:bg-[#272427]',
  ghost:
    'bg-transparent text-[#a52517] border-transparent hover:bg-[#f8ebe5]',
  subtle:
    'bg-[#ece7e1] text-[#141214] border-transparent hover:bg-[#e2dcd4]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-[34px] px-3 text-xs',
  md: 'h-[42px] px-[18px] text-sm',
  lg: 'h-12 px-[22px] text-base',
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
        'disabled:bg-[#ece7e1] disabled:text-[#8f8883] disabled:border-[#141214]/10 disabled:cursor-not-allowed',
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
