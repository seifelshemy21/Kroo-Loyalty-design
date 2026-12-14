import type { CafeProduct } from '../../types/cafe';

const BG_MAP: Record<CafeProduct['tone'], string> = {
  terracotta: '#f8ebe5',
  moss: '#eef4ec',
  mineral: '#ebf1f6',
  apricot: '#fdf2e8',
  umber: '#f5e6e4',
};

const ACCENT_MAP: Record<CafeProduct['tone'], string> = {
  terracotta: '#e4562e',
  moss: '#7ea172',
  mineral: '#26547c',
  apricot: '#f2a36b',
  umber: '#a52517',
};

export function CafeIllustration({
  type,
  tone,
  size = 'card',
}: {
  type: CafeProduct['illustrationType'];
  tone: CafeProduct['tone'];
  size?: 'card' | 'detail';
}) {
  const bg = BG_MAP[tone];
  const accent = ACCENT_MAP[tone];

  return (
    <div
      className={
        size === 'detail'
          ? 'w-full h-[210px] sm:h-[260px] rounded-[16px] overflow-hidden flex items-center justify-center'
          : 'w-full h-[92px] sm:h-[112px] rounded-[12px] overflow-hidden flex items-center justify-center'
      }
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 110" className="w-full h-full">
        <circle cx="132" cy="24" r="28" fill={accent} fillOpacity="0.16" />
        <circle cx="28" cy="92" r="24" fill="#141214" fillOpacity="0.06" />

        {type === 'hot-cup' && (
          <g>
            <ellipse cx="80" cy="84" rx="34" ry="7" fill="#141214" fillOpacity="0.12" />
            <path d="M52 44h52v26a22 22 0 0 1-22 22H74a22 22 0 0 1-22-22V44Z" fill={accent} />
            <path d="M104 49h9a9 9 0 0 1 0 18h-9" stroke="#141214" strokeWidth="4" fill="none" />
            <ellipse cx="78" cy="44" rx="26" ry="6" fill="#f4f1ed" />
            <path d="M68 24c0 6 4 6 4 12M82 22c0 6 4 6 4 12" stroke={accent} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
          </g>
        )}

        {type === 'iced-glass' && (
          <g>
            <polygon points="58,28 102,28 96,90 64,90" fill={accent} fillOpacity="0.88" />
            <rect x="64" y="42" width="32" height="44" rx="3" fill="#f4f1ed" fillOpacity="0.35" />
            <rect x="68" y="34" width="12" height="12" rx="2" fill="#ffffff" fillOpacity="0.85" />
            <rect x="82" y="42" width="11" height="11" rx="2" fill="#ffffff" fillOpacity="0.7" />
            <line x1="88" y1="16" x2="78" y2="76" stroke="#141214" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {type === 'teapot' && (
          <g>
            <circle cx="82" cy="62" r="25" fill={accent} />
            <path d="M58 58c-10-4-14 2-12 10" stroke="#141214" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M106 52c10 0 12 16 0 20" stroke="#141214" strokeWidth="4" fill="none" />
            <rect x="70" y="34" width="24" height="6" rx="3" fill="#141214" />
            <circle cx="82" cy="30" r="4" fill="#a52517" />
          </g>
        )}

        {type === 'citrus-glass' && (
          <g>
            <circle cx="96" cy="34" r="15" fill="#f6b33c" />
            <path d="M60 32h40l-6 58H66l-6-58Z" fill={accent} fillOpacity="0.85" />
            <ellipse cx="80" cy="32" rx="20" ry="5" fill="#f4f1ed" />
            <circle cx="75" cy="54" r="4" fill="#ffffff" fillOpacity="0.7" />
            <circle cx="86" cy="68" r="3" fill="#ffffff" fillOpacity="0.7" />
          </g>
        )}

        {type === 'pastry' && (
          <g>
            <ellipse cx="80" cy="74" rx="42" ry="12" fill="#141214" fillOpacity="0.1" />
            <path d="M44 68c4-22 20-34 36-34s32 12 36 34H44Z" fill={accent} />
            <path d="M62 38l-6 30M80 34v34M98 38l6 30" stroke="#f4f1ed" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          </g>
        )}

        {type === 'snack-plate' && (
          <g>
            <circle cx="80" cy="56" r="34" fill="#ffffff" />
            <circle cx="80" cy="56" r="28" fill="none" stroke="#141214" strokeOpacity="0.12" strokeWidth="2" />
            <rect x="58" y="42" width="44" height="26" rx="9" fill={accent} />
            <circle cx="72" cy="54" r="6" fill="#7ea172" />
            <circle cx="88" cy="56" r="5" fill="#f6b33c" />
          </g>
        )}
      </svg>
    </div>
  );
}
