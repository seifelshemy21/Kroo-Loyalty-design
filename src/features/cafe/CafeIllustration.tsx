import type { CafeProduct } from '../../types/cafe';

/**
 * Restrained KROO editorial illustration on a uniform calm surface.
 * Eliminates noisy multi-color backgrounds across the 2-column mobile grid.
 */
export function CafeIllustration({
  type,
  tone,
  size = 'card',
}: {
  type: CafeProduct['illustrationType'];
  tone: CafeProduct['tone'];
  size?: 'card' | 'detail';
}) {
  const accent =
    tone === 'terracotta' || tone === 'apricot'
      ? 'var(--kroo-terracotta)'
      : tone === 'umber'
        ? 'var(--kroo-burnt-umber)'
        : 'var(--kroo-charcoal)';

  return (
    <div
      className={[
        'w-full bg-surface-subtle border border-token-subtle overflow-hidden flex items-center justify-center',
        size === 'detail'
          ? 'h-[210px] sm:h-[260px] rounded-token-lg'
          : 'h-[92px] sm:h-[112px] rounded-token-md',
      ].join(' ')}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 110" className="w-full h-full">
        <circle cx="132" cy="24" r="28" fill="var(--kroo-stone)" fillOpacity="0.16" />
        <circle cx="28" cy="92" r="24" fill="var(--kroo-charcoal)" fillOpacity="0.05" />

        {type === 'hot-cup' && (
          <g>
            <ellipse cx="80" cy="84" rx="34" ry="7" fill="var(--kroo-charcoal)" fillOpacity="0.10" />
            <path d="M52 44h52v26a22 22 0 0 1-22 22H74a22 22 0 0 1-22-22V44Z" fill={accent} fillOpacity="0.9" />
            <path d="M104 49h9a9 9 0 0 1 0 18h-9" stroke="var(--kroo-charcoal)" strokeWidth="4" fill="none" />
            <ellipse cx="78" cy="44" rx="26" ry="6" fill="var(--kroo-off-white)" />
            <path d="M68 24c0 6 4 6 4 12M82 22c0 6 4 6 4 12" stroke={accent} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55" />
          </g>
        )}

        {type === 'iced-glass' && (
          <g>
            <polygon points="58,28 102,28 96,90 64,90" fill={accent} fillOpacity="0.86" />
            <rect x="64" y="42" width="32" height="44" rx="3" fill="var(--kroo-off-white)" fillOpacity="0.35" />
            <rect x="68" y="34" width="12" height="12" rx="2" fill="var(--bg-surface)" fillOpacity="0.88" />
            <rect x="82" y="42" width="11" height="11" rx="2" fill="var(--bg-surface)" fillOpacity="0.72" />
            <line x1="88" y1="16" x2="78" y2="76" stroke="var(--kroo-charcoal)" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {type === 'teapot' && (
          <g>
            <circle cx="82" cy="62" r="25" fill={accent} fillOpacity="0.88" />
            <path d="M58 58c-10-4-14 2-12 10" stroke="var(--kroo-charcoal)" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M106 52c10 0 12 16 0 20" stroke="var(--kroo-charcoal)" strokeWidth="4" fill="none" />
            <rect x="70" y="34" width="24" height="6" rx="3" fill="var(--kroo-charcoal)" />
            <circle cx="82" cy="30" r="4" fill="var(--kroo-burnt-umber)" />
          </g>
        )}

        {type === 'citrus-glass' && (
          <g>
            <circle cx="96" cy="34" r="15" fill="var(--kroo-stone)" fillOpacity="0.45" />
            <path d="M60 32h40l-6 58H66l-6-58Z" fill={accent} fillOpacity="0.86" />
            <ellipse cx="80" cy="32" rx="20" ry="5" fill="var(--kroo-off-white)" />
            <circle cx="75" cy="54" r="4" fill="var(--bg-surface)" fillOpacity="0.7" />
            <circle cx="86" cy="68" r="3" fill="var(--bg-surface)" fillOpacity="0.7" />
          </g>
        )}

        {type === 'pastry' && (
          <g>
            <ellipse cx="80" cy="74" rx="42" ry="12" fill="var(--kroo-charcoal)" fillOpacity="0.10" />
            <path d="M44 68c4-22 20-34 36-34s32 12 36 34H44Z" fill={accent} fillOpacity="0.88" />
            <path d="M62 38l-6 30M80 34v34M98 38l6 30" stroke="var(--kroo-off-white)" strokeWidth="2.5" strokeLinecap="round" opacity="0.72" />
          </g>
        )}

        {type === 'snack-plate' && (
          <g>
            <circle cx="80" cy="56" r="34" fill="var(--bg-surface)" />
            <circle cx="80" cy="56" r="28" fill="none" stroke="var(--kroo-charcoal)" strokeOpacity="0.12" strokeWidth="2" />
            <rect x="58" y="42" width="44" height="26" rx="9" fill={accent} fillOpacity="0.88" />
            <circle cx="72" cy="54" r="5" fill="var(--kroo-off-white)" fillOpacity="0.75" />
            <circle cx="88" cy="56" r="4" fill="var(--kroo-stone)" fillOpacity="0.8" />
          </g>
        )}
      </svg>
    </div>
  );
}
