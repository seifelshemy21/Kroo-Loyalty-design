import { IconChevronRight } from '../../components/icons/Icons';
import { Badge, TierBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useLab } from '../../context/labState';
import { formatDateShort } from '../../lib/formatters';
import { useViewportClasses } from '../../lib/responsive';
import type { MemberProfileResponse } from '../../types/api';

export function AccountOverviewTab({
  profile,
  onOpenCard,
}: {
  profile: MemberProfileResponse;
  onOpenCard: () => void;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  return (
    <div className={vp.grid2}>
      <Card variant="elevated" className="p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-2.5 flex-wrap">
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-ink">{profile.fullName}</h2>
              <p className="text-xs text-ink-muted mt-0.5 break-all">{profile.email}</p>
            </div>
            <TierBadge tier={profile.tier.tierName} />
          </div>

          <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-token-subtle text-xs sm:text-sm">
            <div>
              <dt className="text-ink-muted">Member ID</dt>
              <dd className="font-bold text-ink tabular-nums mt-0.5">{profile.memberId}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Branch</dt>
              <dd className="font-bold text-ink mt-0.5">{profile.branchName}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Member since</dt>
              <dd className="font-semibold text-ink-secondary tabular-nums mt-0.5">
                {formatDateShort(profile.memberSince)}
              </dd>
            </div>
            <div>
              <dt className="text-ink-muted">Credits</dt>
              <dd className="font-semibold text-ink-secondary tabular-nums mt-0.5">
                {profile.freeDrinksCredit} drinks · {profile.freeHoursCredit}h
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-3 border-t border-token-subtle flex flex-col gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            className="w-full sm:w-auto self-start"
            rightIcon={<IconChevronRight size={14} />}
            onClick={onOpenCard}
          >
            Membership Card &amp; QR
          </Button>
          <p className="text-xs text-ink-muted">
            Need to update your details? Ask the front desk.
          </p>
        </div>
      </Card>

      <Card variant="default" className="p-4 sm:p-5 flex flex-col gap-3.5">
        <h2 className="text-base font-bold text-ink">Plans &amp; Packages</h2>

        {profile.activePlans.length === 0 && profile.hourPackages.length === 0 ? (
          <p className="text-sm text-ink-secondary">
            Daily Plus access. Plans or room packs added at the front desk appear here.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {profile.activePlans.map((plan) => (
              <div
                key={plan.id}
                className="p-3.5 rounded-[12px] bg-surface-subtle border border-token-subtle"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <strong className="text-sm text-ink">{plan.name}</strong>
                  <Badge tone={plan.status === 'active' ? 'moss' : 'saffron'}>
                    {plan.status}
                  </Badge>
                </div>
                <div className="text-xs text-ink-muted mt-1.5 tabular-nums">
                  {plan.branch} · Renews {formatDateShort(plan.renewsAt)}
                </div>
              </div>
            ))}

            {profile.hourPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="p-3.5 rounded-[12px] bg-surface-subtle border border-token-subtle"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <strong className="text-sm text-ink">{pkg.name}</strong>
                  <Badge tone="mineral" className="tabular-nums">
                    {pkg.hoursRemaining} / {pkg.totalHours}h left
                  </Badge>
                </div>
                <div className="text-xs text-ink-muted mt-1 tabular-nums">
                  Expires {formatDateShort(pkg.expiresAt)}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
