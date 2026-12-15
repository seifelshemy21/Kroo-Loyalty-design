import { KrooPatternOverlay } from '../../components/brand/BrandAssets';
import { Badge, TierBadge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { ProgressRing } from '../../components/ui/Progress';
import { useLab } from '../../context/labState';
import { useViewportClasses } from '../../lib/responsive';
import type { EarningRules, TierDefinition, TierProgress } from '../../types/api';

export function TierGuideTab({
  tier,
  tiersTable,
  earningRules,
}: {
  tier: TierProgress;
  tiersTable: TierDefinition[];
  earningRules: EarningRules;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const target = tier.targetPointsForNextTier ?? 120;
  const pct = tier.nextTier
    ? Math.min(100, Math.round((tier.pointsEarnedInWindow / target) * 100))
    : 100;

  return (
    <div className="flex flex-col gap-5">
      <div className={vp.grid2}>
        <Card
          variant="elevated"
          className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5"
        >
          <KrooPatternOverlay variant="open" opacity={0.06} />
          <div className="relative shrink-0">
            <ProgressRing
              percent={pct}
              size={112}
              strokeWidth={10}
              centerLabel={`${pct}%`}
              centerSublabel={tier.nextTier ? `To ${tier.nextTier}` : 'Top tier'}
            />
          </div>
          <div className="relative min-w-0 flex-1 flex flex-col items-center sm:items-start">
            <TierBadge tier={tier.tierName} />
            <h2 className="text-base font-bold text-ink mt-2">
              {tier.nextTier
                ? `${tier.pointsRemaining} points away from ${tier.nextTier}`
                : 'Visionary benefits active'}
            </h2>
            <p className="text-xs text-ink-secondary mt-1 tabular-nums">
              {tier.pointsEarnedInWindow} / {target} qualifying pts earned · {tier.activeDaysInWindow}
              {tier.requiredActiveDaysForNextTier
                ? ` / ${tier.requiredActiveDaysForNextTier} active days`
                : ' active days'}
              {tier.windowDays ? ` over ${tier.windowDays} days` : ''}
            </p>
          </div>
        </Card>

        <Card variant="default" className="flex flex-col justify-center gap-2.5">
          <h2 className="text-base font-bold text-ink">Earn points</h2>
          <ul className="text-sm text-ink-secondary flex flex-col gap-2">
            <li className="flex justify-between gap-2">
              <span>Daily Plus check-in</span>
              <strong className="text-ink tabular-nums shrink-0">
                +{earningRules.dailyPlusCheckin} pts
              </strong>
            </li>
            <li className="flex justify-between gap-2">
              <span>Refer a new member</span>
              <strong className="text-ink tabular-nums shrink-0">
                +{earningRules.referralGiver} pts
              </strong>
            </li>
            <li className="flex justify-between gap-2">
              <span>Referred friend check-in</span>
              <strong className="text-ink tabular-nums shrink-0">
                +{earningRules.referralReceiver} pts
              </strong>
            </li>
          </ul>
        </Card>
      </div>

      <Card variant="default" padding="none" className="overflow-hidden">
        <div className="px-4 sm:px-5 py-4 border-b border-token-subtle">
          <h2 className="text-base font-bold text-ink">Membership Tiers</h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Based on rolling points and active days.
          </p>
        </div>

        {/* Mobile stacked tier cards — no clipped Rooms column */}
        <ul className={`${vp.isMobile ? 'divide-y' : 'md:hidden divide-y'} divide-divider tabular-nums`}>
          {tiersTable.map((row) => {
            const isCurrent = row.tierName === tier.tierName;
            return (
              <li
                key={row.tierName}
                className={`px-4 py-3.5 ${isCurrent ? 'bg-surface-tint' : ''}`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <TierBadge tier={row.tierName} />
                  {isCurrent && (
                    <Badge tone="accent">
                      Current tier
                    </Badge>
                  )}
                </div>
                <div className="text-xs text-ink-secondary mt-2">
                  {row.minPoints === null
                    ? 'Entry tier · No minimum points required'
                    : `${row.minPoints} pts · ${row.minActiveDays} active days / ${row.windowDays}d`}
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-token-subtle text-xs">
                  <div>
                    <span className="text-ink-muted block text-xs">Public Area</span>
                    <strong className="text-ink">{row.publicAreaDiscountPercent}% off</strong>
                  </div>
                  <div>
                    <span className="text-ink-muted block text-xs">Meeting Rooms</span>
                    <strong className="text-ink">{row.roomsDiscountPercent}% off</strong>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Tablet & Desktop 4-column table */}
        <div className={`${vp.isMobile ? 'hidden' : 'hidden md:block'} overflow-x-auto`}>
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-surface-subtle text-ink-muted border-b border-token-subtle">
                <th scope="col" className="py-2.5 px-4 font-semibold">Tier</th>
                <th scope="col" className="py-2.5 px-4 font-semibold">Qualification</th>
                <th scope="col" className="py-2.5 px-4 font-semibold">Public Area</th>
                <th scope="col" className="py-2.5 px-4 font-semibold">Rooms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-divider tabular-nums">
              {tiersTable.map((row) => {
                const isCurrent = row.tierName === tier.tierName;
                return (
                  <tr
                    key={row.tierName}
                    className={isCurrent ? 'bg-surface-tint font-semibold' : ''}
                  >
                    <td className="py-3 px-4">
                      <TierBadge tier={row.tierName} />
                    </td>
                    <td className="py-3 px-4 text-ink-secondary">
                      {row.minPoints === null
                        ? 'Entry tier'
                        : `${row.minPoints} pts · ${row.minActiveDays} days / ${row.windowDays}d`}
                    </td>
                    <td className="py-3 px-4 font-semibold text-ink">
                      {row.publicAreaDiscountPercent}% off
                    </td>
                    <td className="py-3 px-4 font-semibold text-ink">
                      {row.roomsDiscountPercent}% off
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
