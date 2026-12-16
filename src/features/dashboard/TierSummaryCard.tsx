import { IconCheck, IconChevronRight } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/Progress';
import { useLab } from '../../context/labState';
import { formatDateShort } from '../../lib/formatters';
import { Link } from '../../lib/router';
import type { MemberProfileResponse, TierName } from '../../types/api';

const TIER_DOT_CLASS: Record<TierName, string> = {
  Visitor: 'bg-tier-visitor',
  Resident: 'bg-tier-resident',
  Collaborator: 'bg-tier-collaborator',
  Visionary: 'bg-tier-visionary',
};

const PLAN_STATUS_LABEL: Record<'active' | 'expiring', string> = {
  active: 'Active',
  expiring: 'Expiring',
};

export function TierSummaryCard({ profile }: { profile: MemberProfileResponse }) {
  const { viewportPreset } = useLab();
  const { tier, activePlans, hourPackages } = profile;
  const target = tier.targetPointsForNextTier ?? 120;
  const pct = tier.nextTier
    ? Math.min(100, Math.round((tier.pointsEarnedInWindow / target) * 100))
    : 100;

  const benefits =
    tier.perksSummary.length > 0
      ? tier.perksSummary
      : [
          tier.publicAreaDiscountPercent > 0
            ? `${tier.publicAreaDiscountPercent}% off Public Area & Rooms`
            : 'Check in with Daily Plus to earn +2 points per visit',
        ];

  const hasPlansOrPacks = activePlans.length > 0 || hourPackages.length > 0;
  const metricsGridClass =
    viewportPreset === 'mobile-sm'
      ? 'grid grid-cols-1 gap-3'
      : 'grid grid-cols-1 min-[360px]:grid-cols-2 gap-3';

  return (
    <div className="flex flex-col gap-4 sm:gap-5 min-w-0">
      {/* 1. Current Membership & 2. Next Tier Progress */}
      <Card variant="default" className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink-muted">Your membership</span>
            <Link
              to="/rewards?tab=tiers"
              className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[36px] -my-2 text-xs font-semibold text-accent hover:underline shrink-0"
            >
              <span>View all tiers</span>
              <IconChevronRight size={14} />
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${TIER_DOT_CLASS[tier.tierName]}`}
              aria-hidden="true"
            />
            <h2 className="text-xl sm:text-2xl font-bold leading-tight text-ink tracking-tight">
              {tier.tierName}
            </h2>
          </div>

          <ul className="flex flex-col gap-1.5" aria-label="Current tier benefits">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 text-sm text-ink-secondary leading-snug"
              >
                <IconCheck size={14} className="text-accent shrink-0 mt-1" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <section
          aria-label="Next tier progress"
          className="rounded-token-lg bg-surface-subtle border border-token-subtle p-4 flex flex-col gap-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-medium text-ink-muted">
                {tier.nextTier ? `Next tier: ${tier.nextTier}` : 'Top tier status'}
              </div>
              <div className="text-sm font-bold text-ink mt-0.5 leading-snug">
                {tier.nextTier
                  ? `${tier.pointsRemaining} more points to unlock ${tier.nextTier}`
                  : 'Highest tier active'}
              </div>
            </div>
            <span className="text-sm font-bold text-ink tabular-nums shrink-0">
              {pct}%
            </span>
          </div>

          <ProgressBar
            value={tier.pointsEarnedInWindow}
            max={target}
            height={8}
            label={tier.nextTier ? `Progress toward ${tier.nextTier}` : 'Visionary tier progress'}
          />

          <dl className={metricsGridClass}>
            <div>
              <dt className="text-xs text-ink-muted">Points earned</dt>
              <dd className="text-sm font-semibold text-ink tabular-nums mt-0.5">
                {tier.pointsEarnedInWindow} / {target} pts
              </dd>
            </div>
            {tier.requiredActiveDaysForNextTier && (
              <div>
                <dt className="text-xs text-ink-muted">Active visit days</dt>
                <dd className="text-sm font-semibold text-ink tabular-nums mt-0.5">
                  {tier.activeDaysInWindow} / {tier.requiredActiveDaysForNextTier} days
                </dd>
              </div>
            )}
          </dl>

          {tier.windowDays && (
            <p className="text-xs text-ink-muted">
              Counted over the last {tier.windowDays} days.
            </p>
          )}
        </section>
      </Card>

      {/* 3. My Active Plans & Packs */}
      {hasPlansOrPacks && (
        <Card variant="default" className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-ink">My Active Plans &amp; Packs</h2>
            <Link
              to="/account"
              className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[36px] -my-2 text-xs font-semibold text-accent hover:underline shrink-0"
            >
              <span>View in Account</span>
              <IconChevronRight size={14} />
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {activePlans.map((plan) => (
              <div
                key={plan.id}
                className="p-3.5 rounded-token-md bg-surface-subtle border border-token-subtle"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <strong className="text-sm text-ink">{plan.name}</strong>
                  <Badge tone={plan.status === 'active' ? 'success' : 'warning'}>
                    {PLAN_STATUS_LABEL[plan.status]}
                  </Badge>
                </div>
                {plan.description && (
                  <p className="text-xs text-ink-secondary mt-1.5 leading-relaxed">
                    {plan.description}
                  </p>
                )}
                <div className="text-xs text-ink-muted mt-1.5 tabular-nums">
                  {plan.branch} · Renews {formatDateShort(plan.renewsAt)}
                </div>
              </div>
            ))}

            {hourPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="p-3.5 rounded-token-md bg-surface-subtle border border-token-subtle flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <strong className="text-sm text-ink">{pkg.name}</strong>
                  <Badge tone="neutral" className="tabular-nums">
                    {pkg.hoursRemaining} of {pkg.totalHours}h left
                  </Badge>
                </div>
                <ProgressBar
                  value={pkg.hoursRemaining}
                  max={pkg.totalHours}
                  height={6}
                  label={`${pkg.name} hours remaining`}
                />
                <div className="text-xs text-ink-muted tabular-nums">
                  Expires {formatDateShort(pkg.expiresAt)}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
