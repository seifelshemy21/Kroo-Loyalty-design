import { IconChevronRight, IconSignOut } from '../../components/icons/Icons';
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
  onSignOut,
}: {
  profile: MemberProfileResponse;
  onOpenCard: () => void;
  onSignOut: () => void;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div className={vp.grid2}>
        <Card variant="elevated" className="p-4 sm:p-5 flex flex-col gap-4">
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
              <dt className="text-ink-muted">Home branch</dt>
              <dd className="font-bold text-ink mt-0.5">{profile.branchName}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Member since</dt>
              <dd className="font-semibold text-ink-secondary tabular-nums mt-0.5">
                {formatDateShort(profile.memberSince)}
              </dd>
            </div>
            <div>
              <dt className="text-ink-muted">Available credits</dt>
              <dd className="font-semibold text-ink-secondary tabular-nums mt-0.5">
                {profile.freeDrinksCredit} drinks · {profile.freeHoursCredit}h
              </dd>
            </div>
          </dl>

          <div className="pt-1">
            <Button
              variant="secondary"
              size="sm"
              className="w-full sm:w-auto"
              rightIcon={<IconChevronRight size={14} />}
              onClick={onOpenCard}
            >
              Open Membership Card &amp; QR
            </Button>
          </div>
        </Card>

        <Card variant="default" className="p-4 sm:p-5 flex flex-col gap-4">
          <h2 className="text-base font-bold text-ink">Plans &amp; Hour Packages</h2>

          {profile.activePlans.length === 0 && profile.hourPackages.length === 0 ? (
            <p className="text-sm text-ink-secondary">
              You are on standard Daily Plus access. Plans or room hour packs arranged at the front desk will appear here.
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
                  <p className="text-xs text-ink-secondary mt-1">{plan.description}</p>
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

      <Card variant="subtle" className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div>
          <div className="text-sm font-bold text-ink">Member Session</div>
          <div className="text-xs text-ink-muted mt-0.5">
            Profile details are managed by your branch front desk.
          </div>
        </div>
        <Button
          variant="secondary"
          className="w-full sm:w-auto shrink-0"
          leftIcon={<IconSignOut size={16} />}
          onClick={onSignOut}
        >
          Sign out
        </Button>
      </Card>
    </div>
  );
}
