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
  { id: 'design-review', label: 'Review Hub (Index)' },
  { id: 'design-system', label: 'Design System Showcase' },
  { id: 'auth-email', label: '01 · Auth: Email Sign-In' },
  { id: 'auth-otp', label: '02 · Auth: 6-Digit OTP' },
  { id: 'overview', label: '03 · Dashboard Overview' },
  { id: 'membership-card', label: '04 · Membership Card & QR' },
  { id: 'loyalty-tiers', label: '05 · Loyalty & Tiers' },
  { id: 'points-history', label: '06 · Points History' },
  { id: 'rewards', label: '07 · Rewards Catalog' },
  { id: 'redeem-preview', label: '08 · Redemption Preview' },
  { id: 'bookings', label: '09 · Room Bookings' },
  { id: 'activity', label: '10 · Member Activity' },
  { id: 'payments', label: '11 · Payments & Invoices' },
  { id: 'profile', label: '12 · Member Profile' },
];

const STATE_OPTIONS: Array<{ id: LabStateOverride; label: string }> = [
  { id: 'normal', label: 'State: Normal' },
  { id: 'loading', label: 'State: Loading Skeleton' },
  { id: 'empty', label: 'State: Empty' },
  { id: 'error_401', label: 'State: 401 Unauthenticated' },
  { id: 'error_403', label: 'State: 403 Forbidden' },
  { id: 'error_404', label: 'State: 404 Not Found' },
  { id: 'error_422', label: 'State: 422 Unprocessable' },
  { id: 'error_offline', label: 'State: Offline Cached' },
];

const VIEWPORT_BUTTONS: Array<{
  id: ViewportPreset;
  label: string;
  title: string;
}> = [
  { id: 'auto', label: 'Auto', title: 'Full fluid width' },
  { id: 'desktop', label: '1440', title: '1440px Desktop' },
  { id: 'laptop', label: '1280', title: '1280px Laptop' },
  { id: 'tablet', label: '768', title: '768px Tablet' },
  { id: 'mobile', label: '390', title: '390px Mobile' },
];

export function StudioBar() {
  const {
    activeScreen,
    navigate,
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
      <div className="fixed top-2.5 right-3 z-50">
        <button
          type="button"
          onClick={() => setStudioBarExpanded(true)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141214] text-[#f4f1ed] text-xs font-semibold shadow-lg"
        >
          <KrooSymbol variant="white" size={16} />
          <span>Design Lab</span>
          <IconSliders size={13} />
        </button>
      </div>
    );
  }

  return (
    <header
      aria-label="KROO Design Lab Controls"
      className="min-h-[50px] bg-[#141214] text-[#f4f1ed] border-b border-white/10 px-4 py-2 flex items-center justify-between flex-wrap gap-2.5 sticky top-0 z-40"
    >
      <div className="flex items-center gap-2.5 flex-wrap">
        <button
          type="button"
          onClick={() => navigate('design-review')}
          className="inline-flex items-center gap-2 font-bold text-[13px] text-[#f4f1ed]"
        >
          <KrooSymbol variant="white" size={18} />
          <span>KROO Design Lab</span>
        </button>

        <span className="opacity-30" aria-hidden="true">|</span>

        <div className="inline-flex gap-1">
          <button
            type="button"
            onClick={() => navigate('design-review')}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold text-white transition-colors ${
              activeScreen === 'design-review' ? 'bg-[#e4562e]' : 'bg-white/10 hover:bg-white/15'
            }`}
          >
            Review Hub
          </button>
          <button
            type="button"
            onClick={() => navigate('design-system')}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold text-white transition-colors ${
              activeScreen === 'design-system' ? 'bg-[#e4562e]' : 'bg-white/10 hover:bg-white/15'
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
            onChange={(e) => navigate(e.target.value as ScreenId)}
            className="bg-[#242124] text-[#f4f1ed] border border-white/15 rounded-lg px-2.5 py-1 text-xs font-medium"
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
          className="inline-flex items-center bg-[#242124] rounded-lg p-0.5 border border-white/10"
        >
          {VIEWPORT_BUTTONS.map((vp) => {
            const active = viewportPreset === vp.id;
            return (
              <button
                key={vp.id}
                type="button"
                title={vp.title}
                onClick={() => setViewportPreset(vp.id)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                  active ? 'bg-[#e4562e] text-white' : 'text-[#c9c2bc] hover:text-white'
                }`}
              >
                {vp.id === 'desktop' || vp.id === 'laptop' ? (
                  <IconMonitor size={12} />
                ) : vp.id === 'tablet' ? (
                  <IconTablet size={12} />
                ) : vp.id === 'mobile' ? (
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
            className="bg-[#242124] text-[#f4f1ed] border border-white/15 rounded-lg px-2.5 py-1 text-xs font-medium"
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
            className={`text-white border border-white/20 rounded-lg px-2.5 py-1 text-xs font-semibold ${
              stateOverride === 'normal' ? 'bg-[#242124]' : 'bg-[#a52517]'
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
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[#f4f1ed] text-[11px] font-semibold"
        >
          <IconRefresh size={12} />
          <span>Reset</span>
        </button>

        <button
          type="button"
          onClick={() => setStudioBarExpanded(false)}
          title="Collapse Design Lab bar"
          className="px-2 py-1 rounded-lg text-[#b9b3ad] hover:text-white text-[11px] font-semibold"
        >
          Hide
        </button>
      </div>
    </header>
  );
}
