import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { useLab } from '../../context/labState';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface SegmentedControlProps<T extends string> {
  options: Array<SegmentOption<T>>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  idPrefix?: string;
  fullWidthMobile?: boolean;
  showCountOnMobile?: boolean;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'View options',
  idPrefix,
  fullWidthMobile = false,
  showCountOnMobile = false,
}: SegmentedControlProps<T>) {
  const autoPrefix = useId();
  const prefix = idPrefix ?? autoPrefix;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const { viewportPreset } = useLab();
  const isConstrainedMobile =
    viewportPreset === 'mobile' ||
    viewportPreset === 'mobile-sm' ||
    viewportPreset === 'mobile-lg';

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % options.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = options.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextOption = options[nextIndex];
      onChange(nextOption.value);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      className={[
        'bg-surface-muted rounded-full p-1 gap-0.5 max-w-full',
        fullWidthMobile
          ? isConstrainedMobile
            ? 'flex w-full'
            : 'flex w-full sm:inline-flex sm:w-auto'
          : 'inline-flex items-center overflow-x-auto',
      ].join(' ')}
      role="tablist"
      aria-label={ariaLabel}
    >
      {options.map((opt, idx) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            id={`${prefix}-tab-${opt.value}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={`${prefix}-panel-${opt.value}`}
            tabIndex={active ? 0 : -1}
            className={[
              'min-h-[44px] sm:min-h-[40px] rounded-full font-semibold whitespace-nowrap transition duration-150 inline-flex items-center justify-center',
              fullWidthMobile
                ? isConstrainedMobile
                  ? 'flex-1 px-2 py-1.5 text-xs'
                  : 'flex-1 sm:flex-none px-2.5 sm:px-3.5 py-1.5 text-xs'
                : 'px-3.5 py-1.5 text-xs',
              active
                ? 'bg-surface text-ink shadow-token-xs'
                : 'text-ink-secondary hover:text-ink',
            ].join(' ')}
            onClick={() => onChange(opt.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
          >
            <span>{opt.label}</span>
            {typeof opt.count === 'number' && (
              <span
                className={
                  fullWidthMobile && !showCountOnMobile
                    ? isConstrainedMobile
                      ? 'hidden'
                      : 'hidden sm:inline ml-1 tabular-nums'
                    : 'ml-1 tabular-nums'
                }
              >
                ({opt.count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({
  idPrefix,
  value,
  activeValue,
  children,
}: {
  idPrefix: string;
  value: string;
  activeValue: string;
  children: ReactNode;
}) {
  if (value !== activeValue) return null;
  return (
    <div
      role="tabpanel"
      id={`${idPrefix}-panel-${value}`}
      aria-labelledby={`${idPrefix}-tab-${value}`}
      tabIndex={0}
      className="outline-none"
    >
      {children}
    </div>
  );
}

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'Filter options',
  scrollable = false,
}: {
  options: Array<SegmentOption<T>>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  scrollable?: boolean;
}) {
  return (
    <div
      className={
        scrollable
          ? 'flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1'
          : 'flex flex-wrap gap-2'
      }
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            className={[
              'min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition duration-150 whitespace-nowrap shrink-0',
              active
                ? 'bg-surface-dark text-on-dark border-surface-dark'
                : 'bg-surface text-ink-secondary border-token-default hover:border-token-strong hover:text-ink',
            ].join(' ')}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
            {typeof opt.count === 'number' ? ` (${opt.count})` : ''}
          </button>
        );
      })}
    </div>
  );
}
