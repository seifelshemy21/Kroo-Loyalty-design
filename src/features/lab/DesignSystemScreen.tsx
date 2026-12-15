import { useId, useState } from 'react';
import {
  KrooGeometricAccent,
  KrooLogo,
  KrooPatternOverlay,
  KrooSymbol,
} from '../../components/brand/BrandAssets';
import {
  IconArrowLeft,
  IconCheck,
  IconMail,
  IconSearch,
} from '../../components/icons/Icons';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge, TierBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { OtpInput } from '../../components/ui/OtpInput';
import { ProgressBar, ProgressRing } from '../../components/ui/Progress';
import { FilterPills, SegmentedControl } from '../../components/ui/SegmentedControl';
import { SkeletonBlock } from '../../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../../components/ui/StateViews';
import { Switch } from '../../components/ui/Switch';
import { useLab } from '../../context/labState';
import { useViewportClasses } from '../../lib/responsive';
import { KrooApiError } from '../../types/api';

const PRIMARY_COLORS = [
  { name: 'Terracotta', hex: '#e4562e', token: '--kroo-terracotta', usage: 'Hero surfaces, progress, active switch & focus rings' },
  { name: 'Burnt Umber', hex: '#a52517', token: '--kroo-burnt-umber', usage: 'Primary AA/AAA CTA buttons, links, active nav & error text' },
  { name: 'Off-white', hex: '#f4f1ed', token: '--kroo-off-white', usage: 'Primary structural canvas background' },
  { name: 'Charcoal', hex: '#141214', token: '--kroo-charcoal', usage: 'Primary text, dark studio & membership card surfaces' },
];

const SECONDARY_COLORS = [
  { name: 'Moss', hex: '#7ea172', token: '--kroo-moss', usage: 'Collaborator tier dot & semantic success foundation' },
  { name: 'Apricot', hex: '#f2a36b', token: '--kroo-apricot', usage: 'Resident tier dot & warm geometric accents' },
  { name: 'Mineral', hex: '#26547c', token: '--kroo-mineral', usage: 'Visionary tier dot & semantic info foundation' },
  { name: 'Clay', hex: '#ed9494', token: '--kroo-clay', usage: 'Official secondary token (reserved)' },
  { name: 'Saffron', hex: '#f6b33c', token: '--kroo-saffron', usage: 'Semantic warning foundation (open/due states)' },
  { name: 'Stone', hex: '#b9b3ad', token: '--kroo-stone', usage: 'Visitor tier dot, muted artwork & structural neutral' },
];

export function DesignSystemScreen() {
  const { navigateScreen, showToast, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const segPrefix = useId();

  const [sampleInput, setSampleInput] = useState('nour.sample@kroo.test');
  const [sampleOtp, setSampleOtp] = useState('482910');
  const [segment, setSegment] = useState<'overview' | 'billing'>('overview');
  const [pill, setPill] = useState<'all' | 'earned' | 'spent'>('all');
  const [switchVal, setSwitchVal] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-7 pb-16 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<IconArrowLeft size={15} />}
            onClick={() => navigateScreen('design-review')}
            className="pl-0 mb-1.5"
          >
            Back to Design Review Hub
          </Button>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">
            KROO Editorial Minimal Design System
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Unified semantic CSS tokens, WCAG 2.2 AA contrast pairings, restrained status feedback, and accessible UI primitives.
          </p>
        </div>

        <Button variant="primary" onClick={() => navigateScreen('home')}>
          Open Member App
        </Button>
      </div>

      {/* 1. Official Brand Colors */}
      <Card variant="default" className="flex flex-col gap-5">
        <div>
          <h2 className="text-xl font-bold text-ink">
            1. Color Palette &amp; Disciplined Usage
          </h2>
          <p className="text-xs text-ink-secondary mt-0.5">
            Charcoal and Off-white establish the quiet foundation; Terracotta leads primary brand moments; Burnt Umber carries accessible CTA fills and accent text; supporting colors serve semantic feedback and tier dots only.
          </p>
        </div>

        <div className={vp.grid4}>
          {PRIMARY_COLORS.map((c) => (
            <div
              key={c.hex}
              className="rounded-token-lg border border-token-subtle overflow-hidden bg-surface-subtle"
            >
              <div
                className="h-[72px] border-b border-token-subtle"
                style={{ backgroundColor: c.hex }}
              />
              <div className="p-3">
                <div className="font-bold text-sm text-ink">{c.name}</div>
                <div className="font-mono text-xs text-accent">
                  {c.hex} · {c.token}
                </div>
                <div className="text-xs text-ink-secondary mt-1">{c.usage}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={vp.grid3}>
          {SECONDARY_COLORS.map((c) => (
            <div
              key={c.hex}
              className="flex items-center gap-3 p-2.5 rounded-token-md border border-token-subtle bg-surface-subtle"
            >
              <div
                className="w-10 h-10 rounded-token-md shrink-0"
                style={{ backgroundColor: c.hex }}
              />
              <div className="min-w-0">
                <div className="font-bold text-xs text-ink">
                  {c.name} <span className="font-mono font-medium">{c.hex}</span>
                </div>
                <div className="text-xs text-ink-muted">{c.usage}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 2. Typography */}
      <Card variant="default" className="flex flex-col gap-5">
        <h2 className="text-xl font-bold text-ink">2. Typography</h2>
        <div className={vp.grid3}>
          <Card variant="subtle">
            <Badge tone="accent">Primary · Red Hat Display</Badge>
            <div className="text-[2.75rem] font-bold leading-none mt-3 tabular-nums text-ink">
              24 pts
            </div>
            <div className="text-xl font-bold mt-1.5 text-ink">
              Headings, UI, tabular figures
            </div>
            <p className="text-xs text-ink-secondary mt-1.5">
              Used for English copy and tabular numerals on points, EGP totals, and dates.
            </p>
          </Card>

          <Card variant="subtle">
            <Badge tone="neutral">Arabic · Rubik</Badge>
            <div className="kroo-arabic text-2xl font-bold mt-3.5 text-ink">
              مساحتك ونقاطك في كرو
            </div>
            <p className="text-xs text-ink-secondary mt-2.5">
              Bundled locally for Arabic localization.
            </p>
          </Card>

          <Card variant="subtle">
            <Badge tone="neutral">Rare Accent · Young Serif</Badge>
            <div className="kroo-editorial-quote text-xl mt-3.5 text-ink">
              Overlap: shapes sharing space without merging.
            </div>
            <p className="text-xs text-ink-secondary mt-2.5">
              Reserved for rare editorial quotes only. LOT is excluded.
            </p>
          </Card>
        </div>
      </Card>

      {/* 3. Brand Marks */}
      <Card variant="default" className="flex flex-col gap-5">
        <h2 className="text-xl font-bold text-ink">3. Official Brand Assets</h2>
        <div className={vp.grid4}>
          <div className="p-5 rounded-token-lg bg-canvas border border-token-subtle flex flex-col gap-3 items-start">
            <KrooLogo variant="primary" height={24} />
            <span className="text-xs text-ink-muted">
              Logo Primary · Light canvas
            </span>
          </div>

          <div className="p-5 rounded-token-lg bg-accent-primary flex flex-col gap-3 items-start">
            <KrooLogo variant="white" height={24} />
            <span className="text-xs font-semibold text-ink">
              Logo White · Terracotta surface
            </span>
          </div>

          <div className="p-5 rounded-token-lg bg-surface border border-token-subtle flex flex-col gap-3 items-start">
            <KrooLogo variant="black" height={24} />
            <span className="text-xs text-ink-muted">
              Logo Black · High contrast
            </span>
          </div>

          <div className="p-5 rounded-token-lg bg-surface-subtle border border-token-subtle flex flex-col gap-3 items-start">
            <KrooLogo variant="monochrome" height={24} />
            <span className="text-xs text-ink-muted">
              Logo Monochrome · Print &amp; minimal
            </span>
          </div>
        </div>

        <div className={vp.grid3}>
          <div className="p-5 rounded-token-lg bg-surface border border-token-subtle flex flex-col gap-3 items-start">
            <div className="flex items-center gap-3 flex-wrap">
              <KrooSymbol variant="full-color" size={32} />
              <KrooSymbol variant="terracotta" size={32} />
              <KrooSymbol variant="black" size={32} />
              <span className="p-1.5 rounded-token-sm bg-surface-dark inline-flex">
                <KrooSymbol variant="white" size={26} />
              </span>
            </div>
            <span className="text-xs text-ink-muted">
              Symbols · Full Color, Terracotta, Black &amp; White
            </span>
          </div>

          <div className="p-5 rounded-token-lg bg-canvas border border-token-subtle flex flex-col gap-3 items-start justify-end min-h-[112px] relative overflow-hidden">
            <KrooPatternOverlay variant="open" opacity={0.28} />
            <span className="relative text-xs font-semibold text-ink bg-surface/90 px-2.5 py-1 rounded-token-sm border border-token-subtle">
              Pattern Open · Hero &amp; backdrop
            </span>
          </div>

          <div className="p-5 rounded-token-lg bg-surface-dark flex flex-col gap-3 items-start justify-end min-h-[112px] relative overflow-hidden">
            <KrooPatternOverlay variant="tile" opacity={0.24} />
            <span className="relative text-xs font-semibold text-on-dark bg-surface-dark/90 px-2.5 py-1 rounded-token-sm border border-on-dark-subtle">
              Pattern Alternation Tile · Card &amp; QR pass
            </span>
          </div>
        </div>
      </Card>

      {/* 4. Interactive Components */}
      <Card variant="default" className="flex flex-col gap-5">
        <h2 className="text-xl font-bold text-ink">4. Accessible Primitives</h2>

        <div className="flex flex-wrap gap-2.5 items-center">
          <Button variant="primary">Primary Umber</Button>
          <Button variant="dark">Charcoal Dark</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="subtle">Subtle</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" loading>
            Loading
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          <TierBadge tier="Visitor" />
          <TierBadge tier="Resident" />
          <TierBadge tier="Collaborator" />
          <TierBadge tier="Visionary" />
          <Badge tone="success">+2 pts earned</Badge>
          <Badge tone="warning">Open balance</Badge>
          <Badge tone="error">Overdue</Badge>
          <Badge tone="info">Front desk</Badge>
          <Badge tone="neutral">-10 pts spent</Badge>
        </div>

        <div className={vp.grid2}>
          <div className="flex flex-col gap-4">
            <Input
              label="Member email"
              value={sampleInput}
              onChange={(e) => setSampleInput(e.target.value)}
              onClear={() => setSampleInput('')}
              leftIcon={<IconMail size={16} />}
              hint="Accessible label and linked hint text"
            />
            <Input
              label="Search with error state"
              defaultValue="invalid@"
              leftIcon={<IconSearch size={16} />}
              error="Enter a valid member email address"
            />
            <div>
              <div className="text-xs font-semibold text-ink-secondary mb-1.5">
                6-Digit OTP Input
              </div>
              <OtpInput value={sampleOtp} onChange={setSampleOtp} />
            </div>
            <AlertBanner tone="info" title="Front-desk notice" icon={null}>
              Unified AlertBanner supports info, success, warning, and error states.
            </AlertBanner>
          </div>

          <div className="flex flex-col gap-4">
            <SegmentedControl
              idPrefix={segPrefix}
              ariaLabel="Sample tabs"
              value={segment}
              onChange={setSegment}
              options={[
                { value: 'overview', label: 'Profile' },
                { value: 'billing', label: 'Billing', count: 3 },
              ]}
            />
            <FilterPills
              value={pill}
              onChange={setPill}
              options={[
                { value: 'all', label: 'All' },
                { value: 'earned', label: 'Earned' },
                { value: 'spent', label: 'Spent' },
              ]}
            />
            <Switch
              label="Accessible switch toggle"
              description="Supports Space/Enter and 44px touch target"
              checked={switchVal}
              onChange={setSwitchVal}
            />
            <div className="flex items-center gap-5 flex-wrap">
              <ProgressRing
                percent={68}
                size={96}
                centerLabel="68%"
                centerSublabel="Visionary"
              />
              <div className="flex-1 min-w-[160px] flex flex-col gap-3">
                <ProgressBar value={84} max={120} height={10} />
                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setModalOpen(true)}
                  >
                    Open Focus Modal
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<IconCheck size={14} />}
                    onClick={() => showToast('Sample confirmation toast')}
                  >
                    Show Toast
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={vp.grid2}>
          <Card variant="subtle" className="flex flex-col gap-3">
            <div className="text-xs font-bold text-ink-muted">Skeleton &amp; Empty</div>
            <SkeletonBlock width="60%" height={20} />
            <SkeletonBlock width="100%" height={42} />
            <EmptyState
              title="No records yet"
              description="Calm empty state using a rotated KROO geometric mark."
              rotation={90}
            />
          </Card>

          <div className="flex flex-col gap-3">
            <ErrorState
              error={
                new KrooApiError(
                  422,
                  'Sample 422 message returned from mock service.',
                )
              }
              onRetry={() => showToast('Retry action triggered', 'info')}
            />
            <Card variant="charcoal" className="relative">
              <div className="absolute -right-2.5 -bottom-2.5">
                <KrooGeometricAccent rotationDeg={270} size={76} />
              </div>
              <div className="text-sm font-bold">Geometric Overlap System</div>
              <p className="text-xs text-on-dark-muted mt-1">
                Marks rotate strictly in 90-degree increments.
              </p>
            </Card>
          </div>
        </div>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Accessible editorial modal"
        subtitle="Focus trap, Escape key close, and focus restoration"
      >
        <p className="text-sm text-ink-secondary mb-4">
          Press Tab to cycle within this dialog or Escape to close and return focus to the trigger button.
        </p>
        <Button variant="primary" fullWidth onClick={() => setModalOpen(false)}>
          Close dialog
        </Button>
      </Modal>
    </main>
  );
}
