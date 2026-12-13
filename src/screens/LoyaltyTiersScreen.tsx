import { IconCheck, IconTier } from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge, TierBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ProgressBar, ProgressRing } from '../components/ui/Progress';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError } from '../types/api';
import { useViewportClasses } from '../utils/responsive';

export function LoyaltyTiersScreen() {
  const { sessionEmail, dataVersion } = useAuth();
  const { navigate, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const { data, loading, error, reload } = useAsyncData(async () => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    const [profile, points] = await Promise.all([
      krooApiService.getMemberProfile(sessionEmail),
      krooApiService.getMemberPoints(sessionEmail),
    ]);
    return { profile, points };
  }, [sessionEmail, dataVersion]);

  const progressPct = data
    ? data.profile.tier.targetPointsForNextTier
      ? Math.min(
          100,
          Math.round(
            (data.profile.tier.pointsEarnedInWindow /
              data.profile.tier.targetPointsForNextTier) *
              100,
          ),
        )
      : 100
    : 0;

  return (
    <AppShell
      title="Loyalty & Tiers"
      subtitle="Tiers reflect points earned recently on different active days"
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
          <div className={`${vp.grid2} items-stretch`}>
            <Card
              variant="elevated"
              className="flex flex-col items-center justify-center text-center gap-3.5 py-7 px-6"
            >
              <TierBadge tier={data.profile.tier.tierName} />
              <ProgressRing
                percent={progressPct}
                size={156}
                centerLabel={`${progressPct}%`}
                centerSublabel={
                  data.profile.tier.nextTier
                    ? `to ${data.profile.tier.nextTier}`
                    : 'Top tier'
                }
              />
              <div>
                <div className="text-lg font-bold text-[#141214]">
                  {data.profile.tier.nextTier
                    ? `${data.profile.tier.pointsRemaining} points remaining`
                    : 'Visionary tier maintained'}
                </div>
                <p className="text-xs text-[#534d4a] mt-1">
                  {data.profile.tier.nextTier
                    ? `Earn ${data.profile.tier.pointsRemaining} more points across ${data.profile.tier.requiredActiveDaysForNextTier} active days within ${data.profile.tier.windowDays} days to reach ${data.profile.tier.nextTier}.`
                    : 'You enjoy maximum Public Area and Room discounts across every KROO branch.'}
                </p>
              </div>
            </Card>

            <Card variant="default" className="flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-[#141214]">
                  Rolling qualification progress
                </h2>
                <p className="text-xs text-[#534d4a] mt-1">
                  An active day is any day with at least one points-earning event. Spending points never lowers your tier.
                </p>

                <div className="flex flex-col gap-5 mt-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span>Points earned in window</span>
                      <span className="tabular-nums">
                        {data.profile.tier.pointsEarnedInWindow} /{' '}
                        {data.profile.tier.targetPointsForNextTier ?? 120}
                      </span>
                    </div>
                    <ProgressBar
                      value={data.profile.tier.pointsEarnedInWindow}
                      max={data.profile.tier.targetPointsForNextTier ?? 120}
                      color="var(--kroo-terracotta)"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span>Active days in window</span>
                      <span className="tabular-nums">
                        {data.profile.tier.activeDaysInWindow} /{' '}
                        {data.profile.tier.requiredActiveDaysForNextTier ?? 12} days
                      </span>
                    </div>
                    <ProgressBar
                      value={data.profile.tier.activeDaysInWindow}
                      max={data.profile.tier.requiredActiveDaysForNextTier ?? 12}
                      color="var(--kroo-moss)"
                    />
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-[14px] bg-[#f8ebe5] border border-[#a52517]/25 text-xs text-[#a52517] font-semibold">
                +{data.points.earningRules.dailyPlusCheckin} points for every Daily Plus check-in · +{data.points.earningRules.referralGiver} / +{data.points.earningRules.referralReceiver} points when you refer a new member
              </div>
            </Card>
          </div>

          <Card variant="default">
            <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#141214]">
                  All membership tiers
                </h2>
                <p className="text-xs text-[#534d4a] mt-0.5">
                  Live tier thresholds returned from KROO loyalty rules.
                </p>
              </div>
              <Button variant="primary" size="sm" onClick={() => navigate('rewards')}>
                Redeem points
              </Button>
            </div>

            <div className={vp.grid4}>
              {data.points.tiersTable.map((tier) => {
                const isCurrent = tier.tierName === data.profile.tier.tierName;
                return (
                  <div
                    key={tier.tierName}
                    className={`p-4 rounded-[14px] flex flex-col justify-between gap-3 ${
                      isCurrent
                        ? 'bg-[#f8ebe5] border-[1.5px] border-[#e4562e]'
                        : 'bg-[#faf8f5] border border-[#141214]/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 font-bold text-base text-[#141214]">
                          <IconTier size={16} color={`var(${tier.accentColorToken})`} />
                          {tier.tierName}
                        </span>
                        {isCurrent && <Badge tone="terracotta">Current</Badge>}
                      </div>

                      <div className="text-xs text-[#534d4a] mt-2.5">
                        {tier.minPoints ? (
                          <span className="tabular-nums">
                            <strong>{tier.minPoints}</strong> pts ·{' '}
                            <strong>{tier.minActiveDays}</strong> active days in{' '}
                            <strong>{tier.windowDays}</strong> days
                          </span>
                        ) : (
                          <span>Entry tier upon joining KROO</span>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-[#141214]/10 pt-2.5 flex flex-col gap-1 text-xs text-[#141214]">
                      <div className="flex items-center gap-1.5">
                        <IconCheck size={13} color="var(--kroo-moss)" />
                        <span>
                          {tier.publicAreaDiscountPercent > 0
                            ? `${tier.publicAreaDiscountPercent}% off Public Area`
                            : 'Standard Public Area rate'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <IconCheck size={13} color="var(--kroo-moss)" />
                        <span>
                          {tier.roomsDiscountPercent > 0
                            ? `${tier.roomsDiscountPercent}% off Rooms`
                            : 'Standard Room rate'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}
    </AppShell>
  );
}
