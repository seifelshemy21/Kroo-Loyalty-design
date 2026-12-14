import { IconCheck } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import type { MemberProfileResponse } from '../../types/api';

export function BenefitsSummaryCard({ profile }: { profile: MemberProfileResponse }) {
  const perks = profile.tier.perksSummary;
  const activePlan = profile.activePlans[0];
  const hourPkg = profile.hourPackages[0];

  return (
    <Card variant="default" className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-ink">Active Membership Benefits</h2>
        <Badge tone="neutral">{profile.tier.tierName}</Badge>
      </div>

      {perks.length > 0 ? (
        <ul className="flex flex-col gap-2 text-sm text-ink-secondary">
          {perks.map((perk) => (
            <li key={perk} className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-[#eef4ec] text-[#35582a] inline-flex items-center justify-center shrink-0 mt-0.5">
                <IconCheck size={12} />
              </span>
              <span>{perk}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-ink-secondary">
          Check in with Daily Plus at any branch front desk to earn +2 points per visit and unlock Resident discounts.
        </p>
      )}

      {(activePlan || hourPkg) && (
        <div className="pt-3 border-t border-token-subtle flex flex-wrap gap-2 text-xs">
          {activePlan && (
            <Badge tone="moss">{activePlan.name}</Badge>
          )}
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
