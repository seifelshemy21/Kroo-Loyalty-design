import { useId } from 'react';

interface SwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function Switch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: SwitchProps) {
  const labelId = useId();
  const descId = useId();

  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="min-w-0">
        <div id={labelId} className="text-sm font-semibold text-ink">
          {label}
        </div>
        {description && (
          <div id={descId} className="text-xs text-ink-muted mt-0.5">
            {description}
          </div>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={description ? descId : undefined}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className="w-12 h-11 inline-flex items-center justify-center shrink-0 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span
          aria-hidden="true"
          className={[
            'w-11 h-6 rounded-full p-0.5 flex items-center transition-colors duration-150 border',
            checked
              ? 'bg-accent-primary border-transparent justify-end'
              : 'bg-surface-muted border-token-default justify-start',
          ].join(' ')}
        >
          <span className="w-4 h-4 rounded-full bg-surface shadow-token-xs block" />
        </span>
      </button>
    </div>
  );
}
