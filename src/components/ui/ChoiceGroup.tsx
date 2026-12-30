import { useId } from 'react';

export interface ChoiceOption<T extends string> {
  value: T;
  label: string;
}

interface ChoiceGroupProps<T extends string> {
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  options: Array<ChoiceOption<T>>;
  mode: 'single' | 'multiple';
  selected: T[];
  onToggle: (value: T) => void;
  disabled?: boolean;
}

/**
 * Accessible pill-based choice selector matching KROO's Editorial Minimal
 * FilterPills visual language and Input label/hint/error structure.
 */
export function ChoiceGroup<T extends string>({
  label,
  optional = false,
  hint,
  error,
  options,
  mode,
  selected,
  onToggle,
  disabled = false,
}: ChoiceGroupProps<T>) {
  const autoId = useId();
  const legendId = `${autoId}-legend`;
  const hintId = `${autoId}-hint`;
  const errorId = `${autoId}-error`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <fieldset
      className="flex flex-col gap-1.5 border-0 p-0 m-0 min-w-0"
      aria-describedby={describedBy}
      disabled={disabled}
    >
      <div className="flex items-center justify-between gap-2">
        <legend
          id={legendId}
          className="text-xs font-semibold text-ink-secondary tracking-[0.02em] p-0"
        >
          {label}
          {optional && (
            <span className="font-normal text-ink-muted ml-1.5">(optional)</span>
          )}
        </legend>
        {mode === 'multiple' && selected.length > 0 && (
          <span className="text-[11px] text-ink-muted tabular-nums">
            {selected.length} selected
          </span>
        )}
      </div>

      <div
        role="group"
        aria-labelledby={legendId}
        className="flex flex-wrap gap-2"
      >
        {options.map((opt) => {
          const active = selected.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              disabled={disabled}
              onClick={() => onToggle(opt.value)}
              className={[
                'min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition duration-150 whitespace-nowrap',
                disabled
                  ? 'bg-surface-muted text-disabled border-token-subtle cursor-not-allowed'
                  : active
                    ? 'bg-surface-dark text-on-dark border-surface-dark'
                    : 'bg-surface text-ink-secondary border-token-default hover:border-token-strong hover:text-ink',
              ].join(' ')}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {error ? (
        <span
          id={errorId}
          className="text-xs text-status-error-text font-medium"
          role="alert"
        >
          {error}
        </span>
      ) : hint ? (
        <span id={hintId} className="text-xs text-ink-muted leading-relaxed">
          {hint}
        </span>
      ) : null}
    </fieldset>
  );
}
