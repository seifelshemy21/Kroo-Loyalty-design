import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
}

export function Input({
  label,
  hint,
  error,
  leftIcon,
  rightSlot,
  disabled,
  id,
  className = '',
  ...rest
}: InputProps) {
  const inputId =
    id ?? (label ? `kroo-input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-semibold text-[#534d4a] tracking-[0.02em]"
        >
          {label}
        </label>
      )}
      <div
        className={[
          'flex items-center gap-2.5 h-11 px-3.5 rounded-[10px] border transition duration-150',
          'focus-within:border-[#e4562e] focus-within:ring-2 focus-within:ring-[#e4562e]/30',
          error ? 'border-[#a52517]' : 'border-[#141214]/15',
          disabled ? 'bg-[#ece7e1] border-[#141214]/10 text-[#8f8883]' : 'bg-white',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {leftIcon && (
          <span className="text-[#6f6864] inline-flex shrink-0">{leftIcon}</span>
        )}
        <input
          id={inputId}
          className="flex-1 min-w-0 border-0 bg-transparent outline-none text-sm text-[#141214] placeholder:text-[#6f6864]"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          {...rest}
        />
        {rightSlot}
      </div>
      {error ? (
        <span className="text-xs text-[#a52517] font-medium" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="text-xs text-[#6f6864]">{hint}</span>
      ) : null}
    </div>
  );
}
