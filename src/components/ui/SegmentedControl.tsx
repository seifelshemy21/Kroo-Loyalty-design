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
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'View options',
}: SegmentedControlProps<T>) {
  return (
    <div
      className="inline-flex items-center bg-[#ece7e1] rounded-full p-1 gap-0.5"
      role="tablist"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            className={[
              'px-3.5 py-[7px] rounded-full text-xs font-semibold whitespace-nowrap transition duration-150',
              active
                ? 'bg-white text-[#141214] shadow-xs'
                : 'text-[#534d4a] hover:text-[#141214]',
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

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
}: {
  options: Array<SegmentOption<T>>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            className={[
              'px-3.5 py-[7px] rounded-full text-xs font-semibold border transition duration-150',
              active
                ? 'bg-[#141214] text-[#f4f1ed] border-[#141214]'
                : 'bg-white text-[#534d4a] border-[#141214]/15 hover:border-[#141214]/25 hover:text-[#141214]',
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
