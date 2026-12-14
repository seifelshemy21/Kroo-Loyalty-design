interface ProgressBarProps {
  value: number;
  max?: number;
  height?: number;
  color?: string;
  trackColor?: string;
  label?: string;
}

export function ProgressBar({
  value,
  max = 100,
  height = 8,
  color = 'var(--kroo-terracotta)',
  trackColor = 'var(--bg-surface-muted)',
  label,
}: ProgressBarProps) {
  const safeMax = max <= 0 ? 100 : max;
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));

  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'Progress'}
      className="w-full rounded-full overflow-hidden"
      style={{ height, backgroundColor: trackColor }}
    >
      <div
        className="h-full rounded-full transition-all duration-200"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
}

interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  centerLabel?: string;
  centerSublabel?: string;
}

export function ProgressRing({
  percent,
  size = 152,
  strokeWidth = 12,
  color = 'var(--kroo-terracotta)',
  centerLabel,
  centerSublabel,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--bg-surface-muted)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="transition-all duration-200"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-3">
        <span
          className={`tabular-nums font-bold leading-none text-ink ${
            size >= 140 ? 'text-[1.75rem]' : 'text-xl'
          }`}
        >
          {centerLabel ?? `${Math.round(clamped)}%`}
        </span>
        {centerSublabel && (
          <span className="text-xs text-ink-muted mt-0.5">{centerSublabel}</span>
        )}
      </div>
    </div>
  );
}
