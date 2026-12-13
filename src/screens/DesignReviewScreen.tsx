import { KrooLogo } from '../components/brand/BrandAssets';
import {
  IconArrowRight,
  IconMonitor,
  IconRefresh,
  IconSmartphone,
  IconTablet,
} from '../components/icons/Icons';
import { Badge, TierBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SampleDataBanner } from '../components/ui/StateViews';
import { useLab } from '../context/labState';
import type {
  LabStateOverride,
  SamplePersonaId,
  ScreenId,
  ViewportPreset,
} from '../types/lab';
import { useViewportClasses } from '../utils/responsive';

interface InventoryEntry {
  id: ScreenId;
  group:
    | 'Authentication'
    | 'Core Loyalty'
    | 'Redemption'
    | 'Space & Financial'
    | 'Account & System';
  title: string;
  endpoints: string;
  description: string;
}

const SCREEN_INVENTORY: InventoryEntry[] = [
  {
    id: 'auth-email',
    group: 'Authentication',
    title: '01 · Email Sign-In',
    endpoints: 'supabase.auth.signInWithOtp',
    description:
      'Minimal centered email sign-in card with KROO logo, email input, and Continue action.',
  },
  {
    id: 'auth-otp',
    group: 'Authentication',
    title: '02 · 6-Digit OTP Verification',
    endpoints: 'verifyOtp · GET /me',
    description:
      '6-box code entry, countdown resend timer, and 401 non-member error handling.',
  },
  {
    id: 'overview',
    group: 'Core Loyalty',
    title: '03 · Member Overview Dashboard',
    endpoints: 'GET /members/{email} · /points · /points/history',
    description:
      'Points balance hero, current tier card, rolling tier progress, QR shortcut, credits, and recent activity.',
  },
  {
    id: 'membership-card',
    group: 'Core Loyalty',
    title: '04 · Membership Card & QR',
    endpoints: 'GET /members/{email}',
    description:
      'Official patterned digital card, full-screen desk QR modal, active plans, and hour packages.',
  },
  {
    id: 'loyalty-tiers',
    group: 'Core Loyalty',
    title: '05 · Loyalty & Tiers',
    endpoints: 'GET /members/{email} · /points',
    description:
      'Radial tier progress, active days tracking, earning rules, and 4-tier comparison table.',
  },
  {
    id: 'points-history',
    group: 'Core Loyalty',
    title: '06 · Points History',
    endpoints: 'GET /members/{email}/points/history',
    description:
      'Newest-first ledger across all 9 official event types with earned/spent filtering and search.',
  },
  {
    id: 'rewards',
    group: 'Redemption',
    title: '07 · Rewards Catalog',
    endpoints: 'GET /members/{email}/points',
    description:
      'Dynamic perks for current balance (max 10 pts), 1–10 value guide, and front-desk discount passes.',
  },
  {
    id: 'redeem-preview',
    group: 'Redemption',
    title: '08 · Redemption Preview & Confirm',
    endpoints: 'POST /charges/redeem-points',
    description:
      'Two-step preview then live confirm updating balance, credits, and points history.',
  },
  {
    id: 'bookings',
    group: 'Space & Financial',
    title: '09 · Room Bookings',
    endpoints: 'GET /members/{email}/bookings',
    description:
      'Upcoming, completed, and cancelled reservations with tier discount breakdown modal.',
  },
  {
    id: 'activity',
    group: 'Space & Financial',
    title: '10 · Member Activity',
    endpoints: 'GET /members/{email}/page · /bookings',
    description:
      'Unified chronological feed of Daily Plus visits, café orders, and invoice updates.',
  },
  {
    id: 'payments',
    group: 'Space & Financial',
    title: '11 · Payments & Invoices',
    endpoints: 'GET /open-balance · /payments · /invoices',
    description:
      'Open EGP balance summary, settlement guide, payment records, and itemized invoice modal.',
  },
  {
    id: 'profile',
    group: 'Account & System',
    title: '12 · Member Profile',
    endpoints: 'GET /me · GET /members/{email}',
    description:
      'Read-only desk-managed member details, local notification toggles, and sign out.',
  },
  {
    id: 'design-system',
    group: 'Account & System',
    title: 'Design System & Component Showcase',
    endpoints: 'Design tokens & UI primitives',
    description:
      'Live color palette, Red Hat Display & Rubik specs, brand rules, and interactive components.',
  },
];

const VIEWPORTS: Array<{ id: ViewportPreset; label: string; width: string }> = [
  { id: 'auto', label: 'Fluid Auto', width: '100%' },
  { id: 'desktop', label: 'Desktop', width: '1440px' },
  { id: 'laptop', label: 'Laptop', width: '1280px' },
  { id: 'tablet', label: 'Tablet', width: '768px' },
  { id: 'mobile', label: 'Mobile', width: '390px' },
];

const STATES: Array<{ id: LabStateOverride; label: string }> = [
  { id: 'normal', label: 'Normal' },
  { id: 'loading', label: 'Loading Skeleton' },
  { id: 'empty', label: 'Empty State' },
  { id: 'error_401', label: '401 Auth' },
  { id: 'error_403', label: '403 Forbidden' },
  { id: 'error_404', label: '404 Not Found' },
  { id: 'error_422', label: '422 Rule Error' },
  { id: 'error_offline', label: 'Offline Cached' },
];

export function DesignReviewScreen() {
  const {
    navigate,
    openRedeemPreview,
    viewportPreset,
    setViewportPreset,
    stateOverride,
    setStateOverride,
    activePersonaId,
    personasMeta,
    selectPersona,
    resetDemo,
  } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const groups = Array.from(new Set(SCREEN_INVENTORY.map((s) => s.group)));

  return (
    <div className="max-w-[1180px] mx-auto px-6 py-8 pb-16 flex flex-col gap-6">
      <Card variant="elevated" className="p-7">
        <div className="flex justify-between items-start gap-5 flex-wrap">
          <div className="flex flex-col gap-3 max-w-[680px]">
            <div className="flex items-center gap-3 flex-wrap">
              <KrooLogo variant="primary" height={28} />
              <Badge tone="terracotta">Phase 1 · Design Lab</Badge>
              <SampleDataBanner label="Editorial Minimal Prototype" />
            </div>
            <h1 className="text-3xl font-extrabold leading-tight mt-1.5 text-[#141214]">
              KROO Loyalty Design Review Hub
            </h1>
            <p className="text-sm text-[#534d4a]">
              Interactive prototype built on the official KROO Developer Guide and Brand Kit. All screens read asynchronously through the mock API contract without hardcoded UI data.
            </p>
          </div>

          <div className="flex gap-2.5 flex-wrap">
            <Button variant="primary" onClick={() => navigate('overview')}>
              Open Member App
            </Button>
            <Button variant="secondary" onClick={() => navigate('design-system')}>
              Open Design System
            </Button>
            <Button
              variant="subtle"
              leftIcon={<IconRefresh size={14} />}
              onClick={() => void resetDemo()}
            >
              Reset Sample Data
            </Button>
          </div>
        </div>
      </Card>

      <div className={vp.grid2}>
        <Card variant="default">
          <h2 className="text-base font-bold text-[#141214] mb-1">
            Sample Member Scenarios
          </h2>
          <p className="text-xs text-[#534d4a] mb-3.5">
            Switch active member persona or jump directly into a guided flow.
          </p>

          <div className="flex flex-col gap-3">
            {personasMeta.map((p) => {
              const active = activePersonaId === p.id;
              return (
                <div
                  key={p.id}
                  className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-[10px] border ${
                    active
                      ? 'bg-[#f8ebe5] border-[#e4562e]'
                      : 'bg-[#faf8f5] border-[#141214]/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-sm text-[#141214]">
                        {p.fullName}
                      </strong>
                      <TierBadge tier={p.tierName} />
                    </div>
                    <div className="text-xs text-[#6f6864] mt-0.5">
                      {p.email} · {p.summary}
                    </div>
                  </div>

                  <Button
                    variant={active ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() =>
                      void selectPersona(p.id as SamplePersonaId, 'overview')
                    }
                  >
                    {active ? 'Active' : 'Launch'}
                  </Button>
                </div>
              );
            })}
          </div>

          <div className="flex gap-2 flex-wrap mt-3.5">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                void selectPersona('nour').then(() =>
                  openRedeemPreview('All Drinks'),
                );
              }}
            >
              Test Live Redemption
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('auth-email')}
            >
              Test Email + OTP Flow
            </Button>
          </div>
        </Card>

        <Card variant="default" className="flex flex-col gap-5">
          <div>
            <h2 className="text-base font-bold text-[#141214] mb-1">
              Responsive Breakpoint Preview
            </h2>
            <p className="text-xs text-[#534d4a] mb-3">
              Test intentional desktop sidebar, tablet drawer, and 390px mobile bottom-nav layouts.
            </p>
            <div className="flex flex-wrap gap-2">
              {VIEWPORTS.map((item) => {
                const active = viewportPreset === item.id;
                return (
                  <Button
                    key={item.id}
                    variant={active ? 'dark' : 'secondary'}
                    size="sm"
                    leftIcon={
                      item.id === 'desktop' || item.id === 'laptop' ? (
                        <IconMonitor size={13} />
                      ) : item.id === 'tablet' ? (
                        <IconTablet size={13} />
                      ) : item.id === 'mobile' ? (
                        <IconSmartphone size={13} />
                      ) : undefined
                    }
                    onClick={() => setViewportPreset(item.id)}
                  >
                    {item.label} ({item.width})
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#141214]/10 pt-3.5">
            <h2 className="text-base font-bold text-[#141214] mb-1">
              Interaction &amp; Error State Simulator
            </h2>
            <p className="text-xs text-[#534d4a] mb-3">
              Simulate API loading skeletons, empty datasets, and exact HTTP error states across all screens.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {STATES.map((st) => {
                const active = stateOverride === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStateOverride(st.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      active
                        ? st.id === 'normal'
                          ? 'bg-[#141214] text-white border-[#141214]'
                          : 'bg-[#a52517] text-white border-[#a52517]'
                        : 'bg-[#faf8f5] text-[#141214] border-[#141214]/15 hover:border-[#141214]/30'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      <div className="flex flex-col gap-5">
        <div>
          <h2 className="text-xl font-bold text-[#141214]">
            Complete Screen Inventory ({SCREEN_INVENTORY.length} views)
          </h2>
          <p className="text-xs text-[#534d4a] mt-0.5">
            Click any screen to inspect it live in the active viewport and persona state.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group} className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-[#6f6864] uppercase tracking-wider">
              {group}
            </h3>
            <div className={vp.grid3}>
              {SCREEN_INVENTORY.filter((s) => s.group === group).map((screen) => (
                <Card
                  key={screen.id}
                  variant="elevated"
                  interactive
                  onClick={() => navigate(screen.id)}
                  className="flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-base font-bold text-[#141214]">
                      {screen.title}
                    </div>
                    <div className="font-mono text-[11px] text-[#a52517] mt-1">
                      {screen.endpoints}
                    </div>
                    <p className="text-xs text-[#534d4a] mt-2">
                      {screen.description}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#a52517]">
                      Preview <IconArrowRight size={13} />
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
