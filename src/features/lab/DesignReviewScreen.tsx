import { KrooLogo, KrooPatternOverlay } from '../../components/brand/BrandAssets';
import {
  IconArrowRight,
  IconMonitor,
  IconRefresh,
  IconSmartphone,
  IconTablet,
} from '../../components/icons/Icons';
import { Badge, TierBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SampleDataBanner } from '../../components/ui/StateViews';
import { useLab } from '../../context/labState';
import { useViewportClasses } from '../../lib/responsive';
import { Link } from '../../lib/router';
import type {
  LabStateOverride,
  SamplePersonaId,
  ViewportPreset,
} from '../../types/lab';

interface InventoryEntry {
  to: string;
  group: 'Member Destinations' | 'Authentication & Flows' | 'Design Lab';
  title: string;
  endpoints: string;
  description: string;
}

const SCREEN_INVENTORY: InventoryEntry[] = [
  {
    to: '/',
    group: 'Member Destinations',
    title: '01 · Home',
    endpoints: 'GET /members/{email} · /points · /activity · /bookings',
    description:
      'Points balance hero, tier progress summary, quick QR modal, active benefits, quick Café/Bookings links, and recent activity.',
  },
  {
    to: '/rewards',
    group: 'Member Destinations',
    title: '02 · Rewards (Catalog · History · Tiers)',
    endpoints: 'GET /points · /points/history · POST /charges/redeem-points',
    description:
      'Unified loyalty hub with preview-before-confirm redemption flow, points ledger, and tier rules.',
  },
  {
    to: '/cafe',
    group: 'Member Destinations',
    title: '03 · Café Digital Menu (Read-Only)',
    endpoints: 'cafeService.getCategories · getProducts',
    description:
      'Data-driven categories, search, 2-column mobile grid at 320px/375px, and read-only menu cards.',
  },
  {
    to: '/bookings',
    group: 'Member Destinations',
    title: '04 · Bookings',
    endpoints: 'GET /members/{email}/bookings',
    description:
      'Smart-default Upcoming and Previous room reservations with tier discount breakdown modal.',
  },
  {
    to: '/account',
    group: 'Member Destinations',
    title: '05 · Account (Profile · Card & QR · Billing · Settings)',
    endpoints: 'GET /members/{email} · /open-balance · /invoices · /payments',
    description:
      'Grouped member profile, full patterned Membership Card & QR, billing statements, and preferences.',
  },
  {
    to: '/activity',
    group: 'Authentication & Flows',
    title: 'Full Member Activity',
    endpoints: 'krooApiService.getUnifiedActivity',
    description:
      'Complete chronological timeline backing Home’s Recent Activity preview with category filters.',
  },
  {
    to: '/cafe/product/flat-white',
    group: 'Authentication & Flows',
    title: 'Café Product Details (Read-Only)',
    endpoints: 'cafeService.getProductById',
    description:
      'Read-only item details showing sizes, EGP pricing, ingredients, dietary tags, and availability.',
  },
  {
    to: '/auth',
    group: 'Authentication & Flows',
    title: 'Email Sign-In',
    endpoints: 'authService.sendOtp',
    description:
      'Minimal sign-in card with official KROO logo, email input, Continue CTA, and security note.',
  },
  {
    to: '/auth/register',
    group: 'Authentication & Flows',
    title: 'New Member Registration',
    endpoints: 'POST /auth/register · /auth/verify-code',
    description:
      'Calm two-tier registration form with required essentials, conditional WhatsApp toggle, collapsed optional profile details, and state previews.',
  },
  {
    to: '/auth/otp',
    group: 'Authentication & Flows',
    title: '6-Digit OTP Verification',
    endpoints: 'authService.verifyOtp · GET /me',
    description:
      '6-box code input, resend timer, invalid code alert (000000), and redirect to Home.',
  },
  {
    to: '/design-system',
    group: 'Design Lab',
    title: 'Design System & Token Showcase',
    endpoints: 'tokens.css · accessible UI primitives',
    description:
      'Official color palette, Red Hat Display & Rubik specs, contrast rules, and interactive components.',
  },
];

const VIEWPORTS: Array<{ id: ViewportPreset; label: string; width: string }> = [
  { id: 'auto', label: 'Fluid Auto', width: '100%' },
  { id: 'desktop', label: 'Desktop', width: '1440px' },
  { id: 'laptop', label: 'Laptop', width: '1024px' },
  { id: 'tablet', label: 'Tablet', width: '768px' },
  { id: 'mobile-lg', label: 'Large Mobile', width: '430px' },
  { id: 'mobile', label: 'Mobile', width: '375px' },
  { id: 'mobile-sm', label: 'Small Mobile', width: '320px' },
];

const STATES: Array<{ id: LabStateOverride; label: string }> = [
  { id: 'normal', label: 'Normal' },
  { id: 'loading', label: 'Loading Skeleton' },
  { id: 'empty', label: 'Empty State' },
  { id: 'error_401', label: '401 Auth' },
  { id: 'error_403', label: '403 Forbidden' },
  { id: 'error_404', label: '404 Not Found' },
  { id: 'error_422', label: '422 Rule Error' },
  { id: 'error_offline', label: 'Offline (Cached)' },
  { id: 'error_offline_nocache', label: 'Offline (No Cache)' },
];

export function DesignReviewScreen() {
  const {
    navigateScreen,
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
    <main className="max-w-[1180px] mx-auto px-4 sm:px-6 py-8 pb-16 flex flex-col gap-6">
      <Card variant="elevated" className="p-6 sm:p-7">
        <KrooPatternOverlay variant="open" opacity={0.08} />
        <div className="relative flex justify-between items-start gap-5 flex-wrap">
          <div className="flex flex-col gap-3 max-w-[680px]">
            <div className="flex items-center gap-3 flex-wrap">
              <KrooLogo variant="primary" height={28} />
              <Badge tone="accent">Phase 1 · Design Lab</Badge>
              <SampleDataBanner label="Editorial Minimal Prototype" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold leading-tight mt-1 text-ink">
              KROO Loyalty Design Review Hub
            </h1>
            <p className="text-sm text-ink-secondary">
              Rebuilt 5-destination member experience following Editorial Minimal guidelines, WCAG 2.2 AA accessibility, read-only Café menu rules, and async mock service boundaries.
            </p>
          </div>

          <div className="flex gap-2.5 flex-wrap">
            <Button variant="primary" onClick={() => navigateScreen('home')}>
              Open Member App
            </Button>
            <Button variant="secondary" onClick={() => navigateScreen('design-system')}>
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
          <h2 className="text-base font-bold text-ink mb-1">
            Sample Member Scenarios
          </h2>
          <p className="text-xs text-ink-secondary mb-3.5">
            Switch active member persona or test a specific flow directly.
          </p>

          <div className="flex flex-col gap-3">
            {personasMeta.map((p) => {
              const active = activePersonaId === p.id;
              return (
                <div
                  key={p.id}
                  className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-token-md border ${
                    active
                      ? 'bg-surface-tint border-accent-primary'
                      : 'bg-surface-subtle border-token-subtle'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <strong className="text-sm text-ink">{p.fullName}</strong>
                      <TierBadge tier={p.tierName} />
                    </div>
                    <div className="text-xs text-ink-muted mt-0.5 truncate">
                      {p.email} · {p.summary}
                    </div>
                  </div>

                  <Button
                    variant={active ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() =>
                      void selectPersona(p.id as SamplePersonaId, 'home')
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
                void selectPersona('nour', 'rewards');
              }}
            >
              Test Live Redemption
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigateScreen('auth-email')}
            >
              Test Email + OTP Flow
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigateScreen('auth-register')}
            >
              Preview Registration
            </Button>
          </div>
        </Card>

        <Card variant="default" className="flex flex-col gap-5">
          <div>
            <h2 className="text-base font-bold text-ink mb-1">
              Responsive Breakpoint Preview
            </h2>
            <p className="text-xs text-ink-secondary mb-3">
              Test 1440px, 1024px, 768px, 430px, 375px, and 320px viewports cleanly.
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
                      ) : item.id === 'mobile' || item.id === 'mobile-sm' || item.id === 'mobile-lg' ? (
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

          <div className="border-t border-token-subtle pt-3.5">
            <h2 className="text-base font-bold text-ink mb-1">
              Interaction &amp; Error State Simulator
            </h2>
            <p className="text-xs text-ink-secondary mb-3">
              Simulate loading skeletons, empty states, HTTP errors, and offline behaviors.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {STATES.map((st) => {
                const active = stateOverride === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStateOverride(st.id)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      active
                        ? st.id === 'normal'
                          ? 'bg-surface-dark text-on-dark border-surface-dark'
                          : 'bg-accent-strong text-on-accent border-accent-strong'
                        : 'bg-surface-subtle text-ink border-token-default hover:border-token-strong'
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
          <h2 className="text-xl font-bold text-ink">
            Route &amp; Screen Inventory ({SCREEN_INVENTORY.length} views)
          </h2>
          <p className="text-xs text-ink-secondary mt-0.5">
            Select any destination to inspect it live in the active viewport and persona state.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group} className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-ink-muted uppercase tracking-wider">
              {group}
            </h3>
            <div className={vp.grid3}>
              {SCREEN_INVENTORY.filter((s) => s.group === group).map((screen) => (
                <Link
                  key={screen.to}
                  to={screen.to}
                  className="rounded-token-xl p-5 bg-surface border border-token-subtle shadow-token-sm hover:border-token-strong hover:shadow-token-md transition flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-base font-bold text-ink">{screen.title}</div>
                    <div className="font-mono text-[11px] text-accent mt-1">
                      {screen.to} · {screen.endpoints}
                    </div>
                    <p className="text-xs text-ink-secondary mt-2">
                      {screen.description}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-accent">
                      Preview <IconArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
