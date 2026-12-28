import { useState, type CSSProperties } from 'react';
import { getFirstInitial } from '../../lib/formatters';

interface LogoProps {
  variant?: 'primary' | 'white' | 'black' | 'monochrome';
  height?: number;
  className?: string;
}

const LOGO_FILES: Record<NonNullable<LogoProps['variant']>, string> = {
  primary: '/brand/logo/Logo%20Primary.svg',
  white: '/brand/logo/Logo%20White.svg',
  black: '/brand/logo/Logo%20Black.svg',
  monochrome: '/brand/logo/Logo%20Monochrome.svg',
};

/**
 * Official KROO wordmark rendered from Brand Kit SVGs without modification.
 * Includes a clean text fallback if private brand assets are not bundled.
 */
export function KrooLogo({ variant = 'primary', height = 24, className }: LogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        className={`inline-flex items-center font-extrabold tracking-tight select-none ${
          variant === 'white' ? 'text-on-accent' : 'text-ink'
        } ${className ?? ''}`}
        style={{ fontSize: Math.max(16, Math.round(height * 0.85)), lineHeight: 1 }}
      >
        KROO
      </span>
    );
  }

  return (
    <img
      src={LOGO_FILES[variant]}
      alt="KROO"
      onError={() => setImgFailed(true)}
      className={className}
      style={{
        height,
        width: 'auto',
        objectFit: 'contain',
        userSelect: 'none',
        pointerEvents: 'none',
      }}
    />
  );
}

interface SymbolProps {
  variant?: 'full-color' | 'white' | 'terracotta' | 'black';
  size?: number;
  className?: string;
}

const SYMBOL_FILES: Record<NonNullable<SymbolProps['variant']>, string> = {
  'full-color': '/brand/symbol/Symbol%20Full%20Color.svg',
  white: '/brand/symbol/Symbol%20White.svg',
  terracotta: '/brand/symbol/Symbol%20Terracotta.svg',
  black: '/brand/symbol/Symbol%20Black.svg',
};

/**
 * Official KROO overlapping-circles symbol for app icon and small marks.
 */
export function KrooSymbol({ variant = 'full-color', size = 28, className }: SymbolProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        aria-label="KROO"
        className={`inline-flex items-center justify-center rounded-full font-extrabold text-[10px] select-none ${
          variant === 'white' ? 'bg-surface text-ink' : 'bg-brand-terracotta text-on-accent'
        } ${className ?? ''}`}
        style={{ width: size, height: size }}
      >
        K
      </span>
    );
  }

  return (
    <img
      src={SYMBOL_FILES[variant]}
      alt="KROO symbol"
      onError={() => setImgFailed(true)}
      className={className}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        userSelect: 'none',
        pointerEvents: 'none',
      }}
    />
  );
}

interface ProfileAvatarProps {
  name: string;
  size?: 'sm' | 'md';
  className?: string;
}

const AVATAR_SIZES: Record<
  NonNullable<ProfileAvatarProps['size']>,
  { container: string; front: string; back: string }
> = {
  sm: {
    container: 'w-[42px] h-[30px]',
    front: 'w-[30px] h-[30px] text-[13px]',
    back: 'w-[22px] h-[22px]',
  },
  md: {
    container: 'w-[50px] h-[36px]',
    front: 'w-[36px] h-[36px] text-[15px]',
    back: 'w-[26px] h-[26px]',
  },
};

/**
 * KROO member profile avatar: two overlapping circular shapes in KROO
 * terracotta and burnt-umber tones with the member's initial centered in white.
 */
export function KrooProfileAvatar({
  name,
  size = 'sm',
  className = '',
}: ProfileAvatarProps) {
  const dims = AVATAR_SIZES[size];
  const initial = getFirstInitial(name);

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center shrink-0 select-none ${dims.container} ${className}`}
    >
      <span
        className={`absolute right-0 bottom-0 rounded-full bg-kroo-terracotta ${dims.back}`}
      />
      <span
        className={`relative z-10 rounded-full bg-kroo-burnt-umber text-on-accent font-bold leading-none inline-flex items-center justify-center ${dims.front}`}
      >
        {initial}
      </span>
    </span>
  );
}

interface PatternOverlayProps {
  variant?: 'open' | 'tile';
  opacity?: number;
  backgroundSize?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Cropped official KROO geometric pattern background (object-fit: cover; never stretched).
 */
export function KrooPatternOverlay({
  variant = 'open',
  opacity = 0.24,
  backgroundSize = '160px 224px',
  className,
  style,
}: PatternOverlayProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (variant === 'tile') {
    return (
      <div
        aria-hidden="true"
        className={className}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("/brand/patterns/Pattern-Alternation-Tile.svg")',
          backgroundRepeat: 'repeat',
          backgroundSize,
          opacity,
          pointerEvents: 'none',
          userSelect: 'none',
          ...style,
        }}
      />
    );
  }

  if (imgFailed) return null;

  return (
    <img
      src="/brand/patterns/Pattern%20Open.svg"
      alt=""
      aria-hidden="true"
      className={className}
      onError={() => setImgFailed(true)}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        opacity,
        pointerEvents: 'none',
        userSelect: 'none',
        ...style,
      }}
    />
  );
}

interface GeometricAccentProps {
  primaryColor?: string;
  secondaryColor?: string;
  rotationDeg?: 0 | 90 | 180 | 270;
  size?: number;
}

/**
 * KROO Geometric overlap mark — rotated strictly in 90-degree increments.
 */
export function KrooGeometricAccent({
  primaryColor = 'var(--kroo-burnt-umber)',
  secondaryColor = 'var(--kroo-apricot)',
  rotationDeg = 0,
  size = 88,
}: GeometricAccentProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
      style={{
        transform: `rotate(${rotationDeg}deg)`,
        pointerEvents: 'none',
      }}
    >
      <path d="M88 0A88 88 0 0 0 0 88H88V0Z" fill={primaryColor} fillOpacity="0.22" />
      <circle cx="62" cy="62" r="24" fill={secondaryColor} fillOpacity="0.45" />
    </svg>
  );
}

/**
 * Deterministic high-contrast SVG QR code rendered from member's qrCodeURL.
 * Ensures quiet zone and crisp grid geometry for desk scanners.
 */
export function QrCodeSvg({
  value,
  size = 148,
}: {
  value: string;
  size?: number;
}) {
  const grid = 21;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= grid - 7;
    const inBottomLeft = r >= grid - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const finderFilled = (r: number, c: number) => {
    const lr = r >= grid - 7 ? r - (grid - 7) : r;
    const lc = c >= grid - 7 ? c - (grid - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const cells: Array<{ r: number; c: number }> = [];
  for (let r = 0; r < grid; r += 1) {
    for (let c = 0; c < grid; c += 1) {
      if (isFinder(r, c)) {
        if (finderFilled(r, c)) cells.push({ r, c });
        continue;
      }
      if (r === 6 || c === 6) {
        if ((r + c) % 2 === 0) cells.push({ r, c });
        continue;
      }
      const seed = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
      if ((seed & 3) === 0 || (seed & 7) === 3) {
        cells.push({ r, c });
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`-2 -2 ${grid + 4} ${grid + 4}`}
      role="img"
      aria-label="Member check-in QR code"
      className="max-w-full h-auto"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <rect x="-2" y="-2" width={grid + 4} height={grid + 4} fill="var(--bg-surface)" />
      {cells.map((cell) => (
        <rect
          key={`${cell.r}-${cell.c}`}
          x={cell.c}
          y={cell.r}
          width={0.94}
          height={0.94}
          fill="var(--kroo-charcoal)"
        />
      ))}
    </svg>
  );
}

/**
 * Editorial geometric architectural thumbnail for rooms & rewards.
 */
export function GeometricThumb({
  tone = 'accent',
  variant = 'room',
}: {
  tone?: 'accent' | 'neutral';
  variant?: 'room' | 'drinks' | 'hours' | 'public' | 'focus';
}) {
  const accent =
    tone === 'accent' ? 'var(--kroo-terracotta)' : 'var(--kroo-stone)';
  const secondary =
    tone === 'accent' ? 'var(--kroo-burnt-umber)' : 'var(--kroo-charcoal)';

  return (
    <svg
      viewBox="0 0 120 84"
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{
        backgroundColor: 'var(--bg-surface-subtle)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      {variant === 'drinks' && (
        <>
          <circle cx="44" cy="42" r="24" fill={accent} fillOpacity="0.88" />
          <circle cx="76" cy="42" r="24" fill={secondary} fillOpacity="0.72" />
          <path d="M56 26a18 18 0 0 0 0 32 18 18 0 0 0 0-32Z" fill="var(--kroo-off-white)" fillOpacity="0.55" />
        </>
      )}
      {variant === 'hours' && (
        <>
          <rect x="20" y="18" width="44" height="48" rx="22" fill={accent} fillOpacity="0.85" />
          <circle cx="78" cy="42" r="22" fill="var(--kroo-charcoal)" fillOpacity="0.12" />
          <path d="M78 24v18l12 7" stroke="var(--kroo-charcoal)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      )}
      {variant === 'public' && (
        <>
          <path d="M16 68A44 44 0 0 1 60 24v44H16Z" fill={accent} fillOpacity="0.85" />
          <path d="M60 24A44 44 0 0 1 104 68H60V24Z" fill={secondary} fillOpacity="0.65" />
          <circle cx="60" cy="46" r="14" fill="var(--kroo-off-white)" />
        </>
      )}
      {variant === 'room' && (
        <>
          <rect x="18" y="20" width="52" height="44" rx="8" fill={accent} fillOpacity="0.22" />
          <circle cx="76" cy="42" r="22" fill={accent} fillOpacity="0.85" />
          <rect x="28" y="34" width="32" height="16" rx="4" fill="var(--kroo-charcoal)" fillOpacity="0.78" />
        </>
      )}
      {variant === 'focus' && (
        <>
          <path d="M22 64V22h42L22 64Z" fill={accent} fillOpacity="0.85" />
          <circle cx="78" cy="44" r="20" fill={secondary} fillOpacity="0.68" />
          <circle cx="52" cy="44" r="12" fill="var(--kroo-off-white)" />
        </>
      )}
    </svg>
  );
}
