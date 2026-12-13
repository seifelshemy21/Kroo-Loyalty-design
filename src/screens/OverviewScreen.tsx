import {
  GeometricThumb,
  KrooGeometricAccent,
  KrooPatternOverlay,
  QrCodeSvg,
} from '../components/brand/BrandAssets';
import {
  IconArrowRight,
  IconCheck,
  IconChevronRight,
  IconClock,
  IconCoffee,
  IconMapPin,
  IconReceipt,
  IconTier,
} from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge, TierBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/Progress';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError } from '../types/api';
import {
  formatCurrencyEgp,
  formatDateShort,
  getFirstName,
  getTimeGreeting,
} from '../utils/formatters';
import { useViewportClasses } from '../utils/responsive';

export function OverviewScreen() {
  const { sessionEmail, dataVersion } = useAuth();
  const { navigate, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const { data, loading, error, reload } = useAsyncData(async () => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    const [profile, points, history] = await Promise.all([
      krooApiService.getMemberProfile(sessionEmail),
      krooApiService.getMemberPoints(sessionEmail),
      krooApiService.getPointsHistory(sessionEmail),
    ]);
    return { profile, points, history };
  }, [sessionEmail, dataVersion]);

  const greeting = getTimeGreeting();
  const firstName = data ? getFirstName(data.profile.fullName) : 'Member';

  return (
    <AppShell
      title={`${greeting}, ${firstName}`}
      subtitle={
        data
          ? `${data.profile.branchName} branch · ${data.profile.memberId}`
          : 'Welcome to KROO Loyalty'
      }
    >
      {loading && <SkeletonScreen rows={3} />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('auth-email')}
        />
      )}

      {!loading && !error && data && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="inline-flex items-center gap-1.5 text-[#534d4a] text-sm">
              <IconMapPin size={15} />
              <span>
                {data.profile.branchName} ({data.profile.branch})
              </span>
            </div>
            <TierBadge tier={data.profile.tier.tierName} />
          </div>

          <div className={vp.dashboardSplit}>
            {/* Primary Column */}
            <div className="flex flex-col gap-5">
              <div className={vp.grid2}>
                {/* Points Hero Card */}
                <Card
                  variant="terracotta"
                  className="min-h-[174px] flex flex-col justify-between"
                >
                  <div className="absolute -top-3 -right-3 pointer-events-none">
                    <KrooGeometricAccent
                      primaryColor="#141214"
                      secondaryColor="#f4f1ed"
                      rotationDeg={90}
                      size={96}
                    />
                  </div>
                  <div className="relative">
                    <span className="text-sm font-semibold opacity-90">
                      Your points
                    </span>
                    <div className="tabular-nums text-[2.75rem] font-extrabold leading-none mt-2">
                      {data.profile.points}
                    </div>
                    <p className="text-xs opacity-90 mt-1.5">
                      {data.points.spend > 0
                        ? `Available to spend · Next redemption uses ${data.points.spend} ${
                            data.points.spend === 1 ? 'point' : 'points'
                          }`
                        : 'Available to spend · Earn +2 per Daily Plus check-in'}
                    </p>
                  </div>

                  <div className="relative mt-4">
                    <Button
                      variant="dark"
                      size="sm"
                      rightIcon={<IconArrowRight size={14} />}
                      onClick={() => navigate('rewards')}
                    >
                      {data.profile.points > 0 ? 'Redeem points' : 'View rewards'}
                    </Button>
                  </div>
                </Card>

                {/* Current Tier Card */}
                <Card
                  variant="elevated"
                  className="min-h-[174px] flex flex-col justify-between"
                >
                  <div className="absolute -top-2 -right-2 pointer-events-none">
                    <KrooGeometricAccent
                      primaryColor="#7ea172"
                      secondaryColor="#f2a36b"
                      rotationDeg={180}
                      size={88}
                    />
                  </div>
                  <div className="relative">
                    <div className="flex items-center gap-1.5 text-[#6f6864] text-sm font-semibold">
                      <IconTier size={15} />
                      <span>Current tier</span>
                    </div>
                    <div className="text-2xl font-bold text-[#141214] mt-2">
                      {data.profile.tier.tierName}
                    </div>
                    <ul className="mt-2 flex flex-col gap-1">
                      {data.profile.tier.publicAreaDiscountPercent > 0 ? (
                        <>
                          <li className="text-xs text-[#534d4a] flex items-center gap-1.5">
                            <IconCheck size={13} color="var(--kroo-moss)" />
                            <span>
                              {data.profile.tier.publicAreaDiscountPercent}% off Public Area
                            </span>
                          </li>
                          <li className="text-xs text-[#534d4a] flex items-center gap-1.5">
                            <IconCheck size={13} color="var(--kroo-moss)" />
                            <span>
                              {data.profile.tier.roomsDiscountPercent}% off Meeting &amp; Focus Rooms
                            </span>
                          </li>
                        </>
                      ) : (
                        <li className="text-xs text-[#534d4a]">
                          Earn 30 points across 4 active days to reach Resident
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="relative mt-3.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      rightIcon={<IconChevronRight size={14} />}
                      onClick={() => navigate('loyalty-tiers')}
                      className="pl-0"
                    >
                      Tier progress
                    </Button>
                  </div>
                </Card>
              </div>

              {/* Tier Progress Card */}
              <Card variant="elevated">
                <div className="flex justify-between items-start gap-3 flex-wrap">
                  <div>
                    <h2 className="text-base font-bold text-[#141214]">
                      Tier progress
                    </h2>
                    <p className="text-xs text-[#534d4a] mt-0.5">
                      {data.profile.tier.nextTier
                        ? `Keep earning across active days to reach ${data.profile.tier.nextTier}. Spending points never lowers your tier.`
                        : 'You hold KROO’s highest membership tier across the rolling 60-day window.'}
                    </p>
                  </div>
                  {data.profile.tier.nextTier ? (
                    <span className="tabular-nums text-sm font-bold text-[#a52517]">
                      {data.profile.tier.pointsRemaining} points remaining
                    </span>
                  ) : (
                    <Badge tone="mineral">Top tier active</Badge>
                  )}
                </div>

                <div className="mt-3.5">
                  <ProgressBar
                    value={
                      data.profile.tier.targetPointsForNextTier
                        ? data.profile.tier.pointsEarnedInWindow
                        : 100
                    }
                    max={data.profile.tier.targetPointsForNextTier ?? 100}
                    height={10}
                    label="Points progress toward next tier"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 flex-wrap text-xs text-[#534d4a]">
                  <span className="tabular-nums">
                    {data.profile.tier.pointsEarnedInWindow} /{' '}
                    {data.profile.tier.targetPointsForNextTier ?? 120} points earned in{' '}
                    {data.profile.tier.windowDays ?? 60} days
                  </span>
                  {data.profile.tier.requiredActiveDaysForNextTier && (
                    <span className="tabular-nums">
                      {data.profile.tier.activeDaysInWindow} of{' '}
                      {data.profile.tier.requiredActiveDaysForNextTier} active days
                    </span>
                  )}
                </div>
              </Card>

              {/* Recent Activity */}
              <Card variant="default">
                <div className="flex items-center justify-between mb-3.5">
                  <h2 className="text-base font-bold text-[#141214]">
                    Recent points activity
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    rightIcon={<IconArrowRight size={14} />}
                    onClick={() => navigate('points-history')}
                  >
                    View all
                  </Button>
                </div>

                {data.history.length === 0 ? (
                  <EmptyState
                    title="No points activity yet"
                    description="Check in at any KROO front desk with Daily Plus or refer a colleague to earn your first +2 points."
                    actionLabel="Explore loyalty rules"
                    onAction={() => navigate('loyalty-tiers')}
                  />
                ) : (
                  <div className="flex flex-col gap-3">
                    {data.history.slice(0, 4).map((item) => {
                      const earned = item.kind === 'earned';
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#141214]">
                              {item.label}
                            </div>
                            <div className="text-xs text-[#6f6864] mt-0.5">
                              {item.branch} · {formatDateShort(item.at)}
                            </div>
                          </div>
                          <Badge tone={earned ? 'moss' : 'umber'}>
                            <span className="tabular-nums">
                              {earned ? `+${item.points}` : item.points} pts
                            </span>
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                )}
              </Card>
            </div>

            {/* Right Sidebar Column */}
            <div className="flex flex-col gap-5">
              <Card
                variant="terracotta"
                interactive
                onClick={() => navigate('membership-card')}
                className="text-center py-[22px] px-5"
              >
                <KrooPatternOverlay variant="open" opacity={0.18} />
                <div className="relative flex flex-col items-center gap-3">
                  <div className="p-2.5 bg-white rounded-[14px] shadow-sm">
                    <QrCodeSvg value={data.profile.qrCodeURL} size={118} />
                  </div>
                  <div>
                    <div className="text-base font-bold">Your Membership Card</div>
                    <div className="text-xs opacity-90 mt-0.5">
                      {data.profile.memberId} · Tap to open full screen
                    </div>
                  </div>
                </div>
              </Card>

              <Card variant="elevated">
                <h3 className="text-sm font-bold text-[#141214] mb-3">
                  Available credits
                </h3>
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between px-3 py-2.5 rounded-[10px] bg-[#faf8f5]">
                    <span className="inline-flex items-center gap-2 text-sm font-medium">
                      <IconCoffee size={16} color="var(--kroo-burnt-umber)" />
                      Free drinks
                    </span>
                    <strong className="tabular-nums text-base">
                      {data.profile.freeDrinksCredit}
                    </strong>
                  </div>

                  <div className="flex items-center justify-between px-3 py-2.5 rounded-[10px] bg-[#faf8f5]">
                    <span className="inline-flex items-center gap-2 text-sm font-medium">
                      <IconClock size={16} color="var(--kroo-mineral)" />
                      Free hours
                    </span>
                    <strong className="tabular-nums text-base">
                      {data.profile.freeHoursCredit}h
                    </strong>
                  </div>
                </div>
              </Card>

              <Card variant={data.profile.openBalance > 0 ? 'tinted' : 'default'}>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#534d4a]">
                    <IconReceipt size={15} />
                    Open balance
                  </span>
                  <Badge tone={data.profile.openBalance > 0 ? 'umber' : 'moss'}>
                    {data.profile.openBalance > 0 ? 'Due' : 'Settled'}
                  </Badge>
                </div>
                <div className="tabular-nums text-2xl font-bold mt-2 text-[#141214]">
                  {formatCurrencyEgp(data.profile.openBalance)}
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  className="mt-3"
                  onClick={() => navigate('payments')}
                >
                  View payments &amp; invoices
                </Button>
              </Card>

              <Card
                variant="charcoal"
                interactive
                onClick={() => navigate('rewards')}
                className="p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-[50px] shrink-0">
                    <GeometricThumb variant="drinks" tone="terracotta" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold">Redeem up to 10 points</div>
                    <div className="text-xs text-[#c8c1bb] mt-0.5">
                      Convert points into drinks, hours, or visit discounts.
                    </div>
                  </div>
                  <IconChevronRight size={16} />
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
