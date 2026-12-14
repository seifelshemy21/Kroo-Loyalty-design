import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';

interface OtpInputProps {
  value: string;
  onChange: (nextValue: string) => void;
  disabled?: boolean;
  error?: string;
}

export function OtpInput({
  value,
  onChange,
  disabled = false,
  error,
}: OtpInputProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length: 6 }, (_, idx) => value[idx] ?? '');

  const focusAt = (index: number) => {
    const target = inputsRef.current[Math.max(0, Math.min(5, index))];
    target?.focus();
    target?.select();
  };

  const handleDigitChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, '');
    if (!clean) {
      const next = digits.slice();
      next[index] = '';
      onChange(next.join(''));
      return;
    }

    if (clean.length > 1) {
      const next = clean.slice(0, 6).split('');
      const joined = Array.from({ length: 6 }, (_, i) => next[i] ?? '').join('');
      onChange(joined);
      focusAt(Math.min(5, clean.length));
      return;
    }

    const next = digits.slice();
    next[index] = clean;
    onChange(next.join(''));
    if (index < 5) {
      focusAt(index + 1);
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        const next = digits.slice();
        next[index - 1] = '';
        onChange(next.join(''));
        focusAt(index - 1);
        e.preventDefault();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      focusAt(index - 1);
      e.preventDefault();
    } else if (e.key === 'ArrowRight' && index < 5) {
      focusAt(index + 1);
      e.preventDefault();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    onChange(pasted);
    focusAt(Math.min(5, pasted.length));
  };

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="grid grid-cols-6 gap-2"
        role="group"
        aria-label="6-digit verification code"
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={6}
            value={digit}
            disabled={disabled}
            aria-label={`Digit ${index + 1}`}
            className={[
              'h-[52px] w-full text-center text-xl font-bold tabular-nums rounded-token-md border-[1.5px] transition duration-150',
              'focus:outline-none focus:border-focus focus:ring-2 focus:ring-focus/30',
              error
                ? 'border-status-error-solid bg-status-error-bg text-status-error-text'
                : 'border-token-default bg-surface text-ink',
            ].join(' ')}
            onChange={(e) => handleDigitChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
          />
        ))}
      </div>
      {error && (
        <span className="text-xs text-status-error-text font-medium" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
