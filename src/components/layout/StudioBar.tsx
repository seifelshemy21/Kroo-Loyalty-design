import { useLab } from '../../context/labState';
import type {
  LabStateOverride,
  SamplePersonaId,
  ScreenId,
  ViewportPreset,
} from '../../types/lab';
import { KrooSymbol } from '../brand/BrandAssets';
import {
  IconMonitor,
  IconRefresh,
  IconSliders,
  IconSmartphone,
  IconTablet,
} from '../icons/Icons';

const SCREEN_OPTIONS: Array<{ id: ScreenId; label: string }> = [
  { id: 'design-review', label: 'Review Hub' },
  { id: 'design-system', label: 'Design System' },
  { id: 'auth-email', label: 'Auth · Email Sign-In' },
  { id: 'auth-register', label: 'Auth · New Member Registration' },
  { id: 'auth-otp', label: 'Auth · 6-Digit OTP' },
  { id: 'home', label: '01 · Home (/)' },
  { id: 'activity', label: '01a · Full Activity (/activity)' },
  { id: 'rewards', label: '02 · Rewards (/rewards)' },
  { id: 'cafe', label: '03 · Café Menu (/cafe)' },
  { id: 'cafe-product', label: '03a · Café Product Detail' },
  { id: 'bookings', label: '04 · Bookings (/bookings)' },
  { id: 'account', label: '05 · Account (/account)' },
];

const STATE_OPTIONS: Array<{ id: LabStateOverride; label: string }> = [
  { id: 'normal', label: 'State: Normal' },
  { id: 'loading', label: 'State: Loading Skeleton' },
  { id: 'empty', label: 'State: Empty' },
  { id: 'error_401', label: 'State: 401 Auth' },
  { id: 'error_403', label: 'State: 403 Forbidden' },
  { id: 'error_404', label: 'State: 404 Not Found' },
  { id: 'error_422', label: 'State: 422 Rule Error' },
  { id: 'error_offline', label: 'State: Offline (Cached)' },
  { id: 'error_offline_nocache', label: 'State: Offline (No Cache)' },
];

const VIEWPORT_BUTTONS: Array<{
  id: ViewportPreset;
  label: string;
  title: string;
}> = [
  { id: 'auto', label: 'Auto', title: 'Fluid responsive width' },
  { id: 'desktop', label: '1440', title: '1440px Desktop' },
  { id: 'laptop', label: '1024', title: '1024px Desktop' },
  { id: 'tablet', label: '768', title: '768px Tablet' },
  { id: 'mobile-lg', label: '430', title: '430px Large Mobile' },
  { id: 'mobile', label: '375', title: '375px Mobile' },
  { id: 'mobile-sm', label: '320', title: '320px Small Mobile' },
];

export function StudioBar() {
  const {
    activeScreen,
    navigateScreen,
    viewportPreset,
    setViewportPreset,
    stateOverride,
    setStateOverride,
    activePersonaId,
    personasMeta,
    selectPersona,
    resetDemo,
    studioBarExpanded,
    setStudioBarExpanded,
  } = useLab();

  if (!studioBarExpanded) {
    return (
      <div className="fixed bottom-[78px] right-3 md:top-2.5 md:bottom-auto z-40">
        <button
          type="button"
          onClick={() => setStudioBarExpanded(true)}
          className="inline-flex items-center gap-2 min-h-[38px] px-3 py-1.5 rounded-full bg-surface-dark text-on-dark text-xs font-semibold shadow-token-lg"
        >
          <KrooSymbol variant="white" size={16} />
          <span>Design Lab</span>
          <IconSliders size={13} />
        </button>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="KROO Design Lab Controls"
      className="min-h-[50px] bg-surface-dark text-on-dark border-b border-on-dark-subtle px-4 py-2 flex items-center justify-between flex-wrap gap-2.5 sticky top-0 z-40"
    >
      <div className="flex items-center gap-2.5 flex-wrap">
        <button
          type="button"
          onClick={() => navigateScreen('design-review')}
          className="inline-flex items-center gap-2 font-bold text-[13px] text-on-dark"
        >
          <KrooSymbol variant="white" size={18} />
          <span>KROO Design Lab</span>
        </button>

        <span className="opacity-30" aria-hidden="true">|</span>

        <div className="inline-flex gap-1">
          <button
            type="button"
            onClick={() => navigateScreen('design-review')}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold text-on-accent transition-colors ${
              activeScreen === 'design-review'
                ? 'bg-accent-strong'
                : 'bg-surface-dark-elevated hover:bg-surface/15'
            }`}
          >
            Review Hub
          </button>
          <button
            type="button"
            onClick={() => navigateScreen('design-system')}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold text-on-accent transition-colors ${
              activeScreen === 'design-system'
                ? 'bg-accent-strong'
                : 'bg-surface-dark-elevated hover:bg-surface/15'
            }`}
          >
            Design System
          </button>
        </div>

        <label className="inline-flex items-center gap-1.5">
          <span className="sr-only">Jump to screen</span>
          <select
            aria-label="Screen switcher"
            value={activeScreen}
            onChange={(e) => navigateScreen(e.target.value as ScreenId)}
            className="bg-surface-dark-elevated text-on-dark border border-on-dark-subtle rounded-token-sm px-2.5 py-1 text-xs font-medium"
          >
            {SCREEN_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div
          role="group"
          aria-label="Viewport preset"
          className="inline-flex items-center bg-surface-dark-elevated rounded-token-sm p-0.5 border border-on-dark-subtle"
        >
          {VIEWPORT_BUTTONS.map((vp) => {
            const active = viewportPreset === vp.id;
            return (
              <button
                key={vp.id}
                type="button"
                title={vp.title}
                onClick={() => setViewportPreset(vp.id)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-accent-strong text-on-accent'
                    : 'text-on-dark-muted hover:text-on-dark'
                }`}
              >
                {vp.id === 'desktop' || vp.id === 'laptop' ? (
                  <IconMonitor size={12} />
                ) : vp.id === 'tablet' ? (
                  <IconTablet size={12} />
                ) : vp.id === 'mobile' || vp.id === 'mobile-sm' || vp.id === 'mobile-lg' ? (
                  <IconSmartphone size={12} />
                ) : null}
                <span>{vp.label}</span>
              </button>
            );
          })}
        </div>

        <label>
          <span className="sr-only">Sample persona</span>
          <select
            aria-label="Sample member persona"
            value={activePersonaId}
            onChange={(e) => void selectPersona(e.target.value as SamplePersonaId)}
            className="bg-surface-dark-elevated text-on-dark border border-on-dark-subtle rounded-token-sm px-2.5 py-1 text-xs font-medium"
          >
            {personasMeta.map((p) => (
              <option key={p.id} value={p.id}>
                {p.fullName} ({p.tierName})
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="sr-only">State override</span>
          <select
            aria-label="Global interaction state simulator"
            value={stateOverride}
            onChange={(e) => setStateOverride(e.target.value as LabStateOverride)}
            className={`text-on-accent border border-on-dark-subtle rounded-token-sm px-2.5 py-1 text-xs font-semibold ${
              stateOverride === 'normal' ? 'bg-surface-dark-elevated' : 'bg-accent-strong'
            }`}
          >
            {STATE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => void resetDemo()}
          title="Reset all sample balances and history"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-token-sm bg-surface-dark-elevated hover:bg-surface/15 text-on-dark text-xs font-semibold"
        >
          <IconRefresh size={12} />
          <span>Reset</span>
        </button>

        <button
          type="button"
          onClick={() => setStudioBarExpanded(false)}
          title="Collapse Design Lab bar"
          className="px-2 py-1 rounded-token-sm text-on-dark-muted hover:text-on-dark text-xs font-semibold"
        >
          Hide
        </button>
      </div>
    </div>
  );
}
