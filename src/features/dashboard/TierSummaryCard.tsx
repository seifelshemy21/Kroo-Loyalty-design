import { IconChevronRight } from '../../components/icons/Icons';
import { TierBadge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/Progress';
import { Link } from '../../lib/router';
import type { TierProgress } from '../../types/api';

export function TierSummaryCard({ tier }: { tier: TierProgress }) {
  const target = tier.targetPointsForNextTier ?? 120;
  const pct = tier.nextTier
    ? Math.min(100, Math.round((tier.pointsEarnedInWindow / target) * 100))
    : 100;

  return (
    <Card variant="elevated" className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <div className="text-xs font-semibold text-ink-muted">Membership tier</div>
          <div className="mt-1.5 flex items-center gap-2.5 flex-wrap">
            <TierBadge tier={tier.tierName} />
            <span className="text-xs font-semibold text-ink-secondary tabular-nums">
              {tier.publicAreaDiscountPercent}% off Public Area · {tier.roomsDiscountPercent}% off Rooms
            </span>
          </div>
        </div>

        <Link
          to="/rewards?tab=tiers"
          className="inline-flex items-center gap-1 min-h-[36px] text-xs font-semibold text-accent hover:underline"
        >
          <span>Tier rules</span>
          <IconChevronRight size={14} />
        </Link>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-ink">
            {tier.nextTier
              ? `${tier.pointsRemaining} pts to ${tier.nextTier}`
              : 'Highest KROO tier reached'}
          </span>
          <span className="text-ink-muted tabular-nums">{pct}%</span>
        </div>

        <ProgressBar
          value={tier.pointsEarnedInWindow}
          max={target}
          height={9}
          label={
            tier.nextTier
              ? `Progress toward ${tier.nextTier}`
              : 'Visionary tier progress'
          }
        />

        <div className="flex items-center justify-between gap-2 text-xs text-ink-muted tabular-nums flex-wrap">
          <span>
            Window points: {tier.pointsEarnedInWindow} / {target}
          </span>
          {tier.requiredActiveDaysForNextTier && (
            <span>
              Active days: {tier.activeDaysInWindow} / {tier.requiredActiveDaysForNextTier}
              {tier.windowDays ? ` (${tier.windowDays}d)` : ''}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
