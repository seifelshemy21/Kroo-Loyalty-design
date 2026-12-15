export type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'ghost' | 'subtle';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-accent-strong text-on-accent border-transparent hover:bg-accent-strong-hover active:opacity-90',
  secondary:
    'bg-surface text-ink border-token-default hover:bg-surface-subtle hover:border-token-strong active:bg-surface-muted',
  dark:
    'bg-surface-dark text-on-dark border-transparent hover:bg-surface-dark-elevated active:opacity-90',
  ghost:
    'bg-transparent text-accent border-transparent hover:bg-surface-tint active:bg-surface-tint',
  subtle:
    'bg-surface-muted text-ink border-transparent hover:bg-surface-muted-hover active:opacity-90',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] sm:min-h-[40px] px-3.5 text-xs',
  md: 'min-h-[44px] px-[18px] text-sm',
  lg: 'min-h-[48px] px-[22px] text-base',
};

/**
 * Shared class builder for <Button> and button-styled <Link> CTAs.
 */
export function buttonClassName({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}): string {
  return [
    'inline-flex items-center justify-center gap-2 font-semibold rounded-token-md border whitespace-nowrap transition-colors duration-150',
    'disabled:bg-surface-muted disabled:text-ink-muted disabled:border-token-subtle disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}
