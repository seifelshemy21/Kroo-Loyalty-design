import { useState } from 'react';
import {
  KrooGeometricAccent,
  KrooLogo,
  KrooPatternOverlay,
  KrooSymbol,
} from '../components/brand/BrandAssets';
import {
  IconArrowLeft,
  IconCheck,
  IconMail,
  IconSearch,
} from '../components/icons/Icons';
import { Badge, TierBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { OtpInput } from '../components/ui/OtpInput';
import { ProgressBar, ProgressRing } from '../components/ui/Progress';
import { FilterPills, SegmentedControl } from '../components/ui/SegmentedControl';
import { SkeletonBlock } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/StateViews';
import { useLab } from '../context/labState';
import { KrooApiError } from '../types/api';
import { useViewportClasses } from '../utils/responsive';

const PRIMARY_COLORS = [
  { name: 'Terracotta', hex: '#e4562e', token: '--kroo-terracotta', usage: 'Buttons, hero surfaces, big numbers' },
  { name: 'Burnt Umber', hex: '#a52517', token: '--kroo-burnt-umber', usage: 'Links, small coloured text, overlap accents' },
  { name: 'Off-white', hex: '#f4f1ed', token: '--kroo-off-white', usage: 'Primary structural canvas background' },
  { name: 'Charcoal', hex: '#141214', token: '--kroo-charcoal', usage: 'Primary text, dark studio/card backgrounds' },
];

const SECONDARY_COLORS = [
  { name: 'Moss', hex: '#7ea172', token: '--kroo-moss', usage: 'Collaborator tier & earned badges' },
  { name: 'Apricot', hex: '#f2a36b', token: '--kroo-apricot', usage: 'Resident tier & warm geometric accent' },
  { name: 'Mineral', hex: '#26547c', token: '--kroo-mineral', usage: 'Visionary tier & hour package accents' },
  { name: 'Clay', hex: '#ed9494', token: '--kroo-clay', usage: 'Subtle secondary accent' },
  { name: 'Saffron', hex: '#f6b33c', token: '--kroo-saffron', usage: 'Pending/attention accents' },
  { name: 'Stone', hex: '#b9b3ad', token: '--kroo-stone', usage: 'Dividers & disabled borders (never text)' },
];

export function DesignSystemScreen() {
  const { navigate, showToast, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const [sampleInput, setSampleInput] = useState('nour.sample@kroo.test');
  const [sampleOtp, setSampleOtp] = useState('482910');
  const [segment, setSegment] = useState<'payments' | 'invoices'>('payments');
  const [pill, setPill] = useState<'all' | 'earned' | 'spent'>('all');
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="max-w-[1160px] mx-auto px-6 py-7 pb-16 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<IconArrowLeft size={15} />}
            onClick={() => navigate('design-review')}
            className="pl-0 mb-1.5"
          >
            Back to Design Review Hub
          </Button>
          <h1 className="text-3xl font-extrabold text-[#141214]">
            KROO Editorial Minimal Design System
          </h1>
          <p className="text-sm text-[#534d4a] mt-1">
            Calm, geometric, and deliberate. Styled with Tailwind CSS utilities backed by KROO Brand Kit tokens, SVG marks, and Red Hat Display typography.
          </p>
        </div>

        <Button variant="primary" onClick={() => navigate('overview')}>
          Open Live Dashboard
        </Button>
      </div>

      {/* 1. Official Brand Colors */}
      <Card variant="default" className="flex flex-col gap-5">
        <div>
          <h2 className="text-xl font-bold text-[#141214]">
            1. Color Palette &amp; Contrast Rules
          </h2>
          <p className="text-xs text-[#534d4a] mt-0.5">
            Terracotta is too light for small text on Off-white: always use Charcoal (#141214) or Burnt Umber (#a52517) for small copy.
          </p>
        </div>

        <div className={vp.grid4}>
          {PRIMARY_COLORS.map((c) => (
            <div
              key={c.hex}
              className="rounded-[14px] border border-[#141214]/10 overflow-hidden bg-[#faf8f5]"
            >
              <div
                className="h-[76px] border-b border-[#141214]/10"
                style={{ backgroundColor: c.hex }}
              />
              <div className="p-3">
                <div className="font-bold text-sm text-[#141214]">{c.name}</div>
                <div className="font-mono text-[11px] text-[#a52517]">
                  {c.hex} · {c.token}
                </div>
                <div className="text-[11px] text-[#534d4a] mt-1">{c.usage}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={vp.grid3}>
          {SECONDARY_COLORS.map((c) => (
            <div
              key={c.hex}
              className="flex items-center gap-3 p-2.5 rounded-[10px] border border-[#141214]/10 bg-[#faf8f5]"
            >
              <div
                className="w-10 h-10 rounded-[10px] shrink-0"
                style={{ backgroundColor: c.hex }}
              />
              <div className="min-w-0">
                <div className="font-bold text-xs text-[#141214]">
                  {c.name}{' '}
                  <span className="font-mono font-medium">{c.hex}</span>
                </div>
                <div className="text-[11px] text-[#6f6864]">{c.usage}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 2. Typography */}
      <Card variant="default" className="flex flex-col gap-5">
        <h2 className="text-xl font-bold text-[#141214]">2. Typography</h2>
        <div className={vp.grid3}>
          <Card variant="subtle">
            <Badge tone="terracotta">Primary · Red Hat Display</Badge>
            <div className="text-[2.75rem] font-extrabold leading-none mt-3 tabular-nums">
              24 pts
            </div>
            <div className="text-xl font-bold mt-1.5">
              Titles, body, buttons, numbers
            </div>
            <p className="text-xs text-[#534d4a] mt-1.5">
              Uses tabular numerals for points, EGP amounts, dates, and member IDs.
            </p>
          </Card>

          <Card variant="subtle">
            <Badge tone="mineral">Arabic · Rubik</Badge>
            <div className="kroo-arabic text-2xl font-bold mt-3.5">
              مساحتك ونقاطك في كرو
            </div>
            <p className="text-xs text-[#534d4a] mt-2.5">
              Bundled locally for upcoming Arabic localization.
            </p>
          </Card>

          <Card variant="subtle">
            <Badge tone="neutral">Rare Accent · Young Serif</Badge>
            <div className="kroo-editorial-quote text-xl mt-3.5">
              Overlap: shapes sharing space without merging.
            </div>
            <p className="text-xs text-[#534d4a] mt-2.5">
              Reserved for rare editorial callouts only.
            </p>
          </Card>
        </div>
      </Card>

      {/* 3. Logos, Symbols & Patterns */}
      <Card variant="default" className="flex flex-col gap-5">
        <h2 className="text-xl font-bold text-[#141214]">
          3. Official Brand Assets &amp; Rules
        </h2>
        <div className={vp.grid3}>
          <div className="p-6 rounded-[14px] bg-[#f4f1ed] border border-[#141214]/10 flex flex-col gap-3 items-start">
            <KrooLogo variant="primary" height={28} />
            <span className="text-[11px] text-[#6f6864]">
              Logo Primary · on Off-white / Light
            </span>
          </div>

          <div className="p-6 rounded-[14px] bg-[#e4562e] flex flex-col gap-3 items-start">
            <KrooLogo variant="white" height={28} />
            <span className="text-[11px] text-white">
              Logo White · on Terracotta
            </span>
          </div>

          <div className="p-6 rounded-[14px] bg-[#141214] flex flex-col gap-3 items-start relative overflow-hidden">
            <KrooPatternOverlay variant="open" opacity={0.22} />
            <div className="relative flex items-center gap-3.5">
              <KrooSymbol variant="white" size={34} />
              <KrooSymbol variant="full-color" size={34} />
            </div>
            <span className="relative text-[11px] text-[#f4f1ed]">
              Symbol &amp; Cropped Pattern
            </span>
          </div>
        </div>

        <div className={vp.grid2}>
          <div className="p-3.5 rounded-[10px] bg-[#eef4ec] text-xs text-[#141214]">
            <strong>Do:</strong> Use SVG files as given, rotate geometric marks only in 90° increments, crop patterns with cover framing, and keep motion short and functional.
          </div>
          <div className="p-3.5 rounded-[10px] bg-[#f9ebe9] text-xs text-[#141214]">
            <strong>Avoid:</strong> Never recolor or stretch logos, never add drop shadows or gradients to the wordmark, and never use exclamation marks, emojis, or confetti.
          </div>
        </div>
      </Card>

      {/* 4. Interactive Component Playground */}
      <Card variant="default" className="flex flex-col gap-5">
        <h2 className="text-xl font-bold text-[#141214]">
          4. Interactive Components
        </h2>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold text-[#6f6864]">Buttons</h3>
          <div className="flex flex-wrap gap-2.5 items-center">
            <Button variant="primary">Primary Terracotta</Button>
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
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold text-[#6f6864]">Badges &amp; Tiers</h3>
          <div className="flex flex-wrap gap-2">
            <TierBadge tier="Visitor" />
            <TierBadge tier="Resident" />
            <TierBadge tier="Collaborator" />
            <TierBadge tier="Visionary" />
            <Badge tone="moss">+2 pts earned</Badge>
            <Badge tone="umber">-10 pts spent</Badge>
            <Badge tone="terracotta">Instant credit</Badge>
          </div>
        </div>

        <div className={vp.grid2}>
          <div className="flex flex-col gap-5">
            <Input
              label="Member email"
              value={sampleInput}
              onChange={(e) => setSampleInput(e.target.value)}
              leftIcon={<IconMail size={16} />}
              hint="Calm helper text below field"
            />
            <Input
              label="Search with error state"
              defaultValue="invalid@"
              leftIcon={<IconSearch size={16} />}
              error="Enter a valid member email address"
            />
            <div>
              <div className="text-xs font-semibold text-[#534d4a] mb-1.5">
                6-Digit OTP Input
              </div>
              <OtpInput value={sampleOtp} onChange={setSampleOtp} />
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <div className="text-xs font-semibold text-[#534d4a] mb-2">
                Segmented &amp; Filter Controls
              </div>
              <div className="flex flex-col gap-3">
                <SegmentedControl
                  value={segment}
                  onChange={setSegment}
                  options={[
                    { value: 'payments', label: 'Payments', count: 2 },
                    { value: 'invoices', label: 'Invoices', count: 3 },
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
              </div>
            </div>

            <div className="flex items-center gap-6 flex-wrap">
              <ProgressRing
                percent={68}
                size={112}
                centerLabel="68%"
                centerSublabel="Visionary"
              />
              <div className="flex-1 min-w-[160px] flex flex-col gap-3">
                <ProgressBar value={84} max={120} height={10} />
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setModalOpen(true)}
                  >
                    Open Modal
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
            <div className="text-xs font-bold text-[#6f6864]">
              Skeleton &amp; Empty State
            </div>
            <SkeletonBlock width="60%" height={20} />
            <SkeletonBlock width="100%" height={42} />
            <EmptyState
              title="No records yet"
              description="Empty states use a single rotated KROO geometric mark and calm guidance."
              rotation={90}
            />
          </Card>

          <div className="flex flex-col gap-3">
            <ErrorState
              error={
                new KrooApiError(
                  422,
                  'Sample 422 message returned directly from API.',
                )
              }
              onRetry={() => showToast('Retry action triggered', 'info')}
            />
            <Card variant="charcoal" className="relative">
              <div className="absolute -right-2.5 -bottom-2.5">
                <KrooGeometricAccent rotationDeg={270} size={76} />
              </div>
              <div className="text-sm font-bold">Geometric Overlap System</div>
              <p className="text-xs text-[#c8c1bb] mt-1">
                Marks rotate strictly in 90-degree steps and never replace the KROO wordmark.
              </p>
            </Card>
          </div>
        </div>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Sample editorial modal"
        subtitle="Accessible dialog with Escape key and backdrop close"
      >
        <p className="text-sm text-[#534d4a] mb-4">
          Modals in KROO Loyalty use crisp white surfaces, generous padding, and short non-bouncy transitions.
        </p>
        <Button variant="primary" fullWidth onClick={() => setModalOpen(false)}>
          Close dialog
        </Button>
      </Modal>
    </div>
  );
}
