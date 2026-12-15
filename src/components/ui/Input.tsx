import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { IconClose } from '../icons/Icons';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
  onClear?: () => void;
  clearLabel?: string;
}

export function Input({
  label,
  hideLabel = false,
  hint,
  error,
  leftIcon,
  rightSlot,
  onClear,
  clearLabel = 'Clear input',
  disabled,
  id,
  value,
  className = '',
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? `kroo-input-${autoId}`;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const describedBy = error ? errorId : hint ? hintId : undefined;
  const hasValue = typeof value === 'string' ? value.length > 0 : Boolean(value);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className={
            hideLabel
              ? 'sr-only'
              : 'text-xs font-semibold text-ink-secondary tracking-[0.02em]'
          }
        >
          {label}
        </label>
      )}
      <div
        className={[
          'flex items-center gap-2 min-h-[44px] px-3.5 rounded-token-md border transition duration-150',
          'focus-within:border-focus focus-within:ring-2 focus-within:ring-focus/30',
          error ? 'border-status-error-solid' : 'border-token-default',
          disabled ? 'bg-surface-muted border-token-subtle text-disabled' : 'bg-surface',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {leftIcon && (
          <span className="text-ink-muted inline-flex shrink-0">{leftIcon}</span>
        )}
        <input
          id={inputId}
          value={value}
          className="flex-1 min-w-0 border-0 bg-transparent outline-none text-sm text-ink placeholder:text-ink-muted py-2"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          {...rest}
        />
        {onClear && hasValue && !disabled && (
          <button
            type="button"
            onClick={onClear}
            aria-label={clearLabel}
            className="w-10 h-10 -mr-1.5 rounded-full inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors shrink-0"
          >
            <IconClose size={14} />
          </button>
        )}
        {rightSlot}
      </div>
      {error ? (
        <span id={errorId} className="text-xs text-status-error-text font-medium" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span id={hintId} className="text-xs text-ink-muted">
          {hint}
        </span>
      ) : null}
    </div>
  );
}
