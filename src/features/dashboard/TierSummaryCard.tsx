import { IconChevronRight } from '../../components/icons/Icons';
import { Badge, TierBadge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/Progress';
import { Link } from '../../lib/router';
import type { MemberProfileResponse } from '../../types/api';

export function TierSummaryCard({ profile }: { profile: MemberProfileResponse }) {
  const { tier, activePlans, hourPackages } = profile;
  const target = tier.targetPointsForNextTier ?? 120;
  const pct = tier.nextTier
    ? Math.min(100, Math.round((tier.pointsEarnedInWindow / target) * 100))
    : 100;

  const activePlan = activePlans[0];
  const hourPkg = hourPackages[0];

  return (
    <Card variant="elevated" className="p-4 sm:p-5 flex flex-col gap-3.5">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5 flex-wrap">
          <TierBadge tier={tier.tierName} />
          <span className="text-xs font-semibold text-ink-secondary tabular-nums">
            {tier.publicAreaDiscountPercent > 0
              ? `${tier.publicAreaDiscountPercent}% off Public Area & Rooms`
              : '+2 pts per Daily Plus check-in'}
          </span>
        </div>

        <Link
          to="/rewards?tab=tiers"
          className="inline-flex items-center gap-1 min-h-[32px] text-xs font-semibold text-accent hover:underline"
        >
          <span>Tier details</span>
          <IconChevronRight size={14} />
        </Link>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-ink">
            {tier.nextTier ? `${tier.pointsRemaining} pts to ${tier.nextTier}` : 'Top tier active'}
          </span>
          <span className="text-ink-muted tabular-nums">{pct}%</span>
        </div>

        <ProgressBar
          value={tier.pointsEarnedInWindow}
          max={target}
          height={8}
          label={tier.nextTier ? `Progress toward ${tier.nextTier}` : 'Visionary tier progress'}
        />

        <div className="text-xs text-ink-muted tabular-nums">
          {tier.pointsEarnedInWindow}/{target} pts
          {tier.requiredActiveDaysForNextTier
            ? ` · ${tier.activeDaysInWindow}/${tier.requiredActiveDaysForNextTier} days`
            : ''}
          {tier.windowDays ? ` · ${tier.windowDays}d` : ''}
        </div>
      </div>

      {(activePlan || hourPkg) && (
        <div className="pt-2.5 border-t border-token-subtle flex flex-wrap gap-2">
          {activePlan && <Badge tone="moss">{activePlan.name}</Badge>}
          {hourPkg && (
            <Badge tone="mineral">
              {hourPkg.name}: {hourPkg.hoursRemaining}h left
            </Badge>
          )}
        </div>
      )}
    </Card>
  );
}
