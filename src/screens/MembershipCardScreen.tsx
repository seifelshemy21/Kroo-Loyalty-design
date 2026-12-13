import { useState } from 'react';
import {
  KrooLogo,
  KrooPatternOverlay,
  QrCodeSvg,
} from '../components/brand/BrandAssets';
import {
  IconCheck,
  IconClock,
  IconCoffee,
  IconQr,
} from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge, TierBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError } from '../types/api';
import { formatDateShort } from '../utils/formatters';
import { useViewportClasses } from '../utils/responsive';

export function MembershipCardScreen() {
  const { sessionEmail, dataVersion } = useAuth();
  const { navigate, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const [deskModalOpen, setDeskModalOpen] = useState(false);

  const { data: profile, loading, error, reload } = useAsyncData(() => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    return krooApiService.getMemberProfile(sessionEmail);
  }, [sessionEmail, dataVersion]);

  return (
    <AppShell
      title="Membership Card"
      subtitle="Present your QR code at any KROO front desk for check-in or visit discounts"
    >
      {loading && <SkeletonScreen rows={3} />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('auth-email')}
        />
      )}

      {!loading && !error && profile && (
        <div className="flex flex-col gap-6">
          <div className={`${vp.grid2} items-start`}>
            {/* Digital Card */}
            <Card
              variant="terracotta"
              className="py-7 px-6 flex flex-col items-center text-center gap-[18px]"
            >
              <KrooPatternOverlay variant="open" opacity={0.2} />

              <div className="relative w-full flex items-center justify-between">
                <KrooLogo variant="white" height={24} />
                <Badge tone="dark">{profile.tier.tierName}</Badge>
              </div>

              <div className="relative">
                <div className="text-xl font-bold">{profile.fullName}</div>
                <div className="text-xs opacity-90 mt-0.5">
                  Member since {formatDateShort(profile.memberSince)}
                </div>
              </div>

              <div className="relative p-3.5 bg-white rounded-[18px] shadow-md">
                <QrCodeSvg value={profile.qrCodeURL} size={172} />
              </div>

              <div className="relative w-full grid grid-cols-2 gap-3 pt-3 border-t border-white/25">
                <div>
                  <div className="text-[11px] opacity-85">Member ID</div>
                  <div className="tabular-nums text-sm font-bold">
                    {profile.memberId}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] opacity-85">Home Branch</div>
                  <div className="text-sm font-bold">{profile.branchName}</div>
                </div>
              </div>

              <div className="relative w-full">
                <Button
                  variant="dark"
                  fullWidth
                  leftIcon={<IconQr size={16} />}
                  onClick={() => setDeskModalOpen(true)}
                >
                  Present at front desk
                </Button>
              </div>
            </Card>

            {/* Right Info Stack */}
            <div className="flex flex-col gap-5">
              <Card variant="elevated">
                <div className="flex items-center justify-between mb-3.5">
                  <h2 className="text-base font-bold text-[#141214]">
                    Balances &amp; credits
                  </h2>
                  <TierBadge tier={profile.tier.tierName} />
                </div>

                <div className={vp.grid3}>
                  <div className="p-3 rounded-[10px] bg-[#f8ebe5]">
                    <div className="text-[11px] text-[#a52517] font-semibold">
                      Points
                    </div>
                    <div className="tabular-nums text-2xl font-bold mt-1 text-[#141214]">
                      {profile.points}
                    </div>
                  </div>

                  <div className="p-3 rounded-[10px] bg-[#faf8f5]">
                    <div className="text-[11px] text-[#6f6864] font-semibold flex items-center gap-1">
                      <IconCoffee size={12} /> Free drinks
                    </div>
                    <div className="tabular-nums text-2xl font-bold mt-1 text-[#141214]">
                      {profile.freeDrinksCredit}
                    </div>
                  </div>

                  <div className="p-3 rounded-[10px] bg-[#faf8f5]">
                    <div className="text-[11px] text-[#6f6864] font-semibold flex items-center gap-1">
                      <IconClock size={12} /> Free hours
                    </div>
                    <div className="tabular-nums text-2xl font-bold mt-1 text-[#141214]">
                      {profile.freeHoursCredit}h
                    </div>
                  </div>
                </div>
              </Card>

              <Card variant="default">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base font-bold text-[#141214]">
                    Your tier benefits
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('loyalty-tiers')}
                  >
                    View all tiers
                  </Button>
                </div>

                {profile.tier.perksSummary.length === 0 ? (
                  <p className="text-sm text-[#534d4a]">
                    Check in with Daily Plus at the front desk to start building tier benefits.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {profile.tier.perksSummary.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-center gap-2.5 text-sm text-[#141214]"
                      >
                        <IconCheck size={16} color="var(--kroo-moss)" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>

              <Card variant="default">
                <h2 className="text-base font-bold text-[#141214] mb-3">
                  Active plans &amp; hour packages
                </h2>

                {profile.activePlans.length === 0 &&
                profile.hourPackages.length === 0 ? (
                  <EmptyState
                    title="No active plans or hour packs"
                    description="Pay-as-you-go Daily Plus check-ins and room bookings appear here once activated at the front desk."
                  />
                ) : (
                  <div className="flex flex-col gap-3">
                    {profile.activePlans.map((plan) => (
                      <div
                        key={plan.id}
                        className="p-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10"
                      >
                        <div className="flex justify-between gap-2">
                          <strong className="text-sm text-[#141214]">
                            {plan.name}
                          </strong>
                          <Badge tone="moss">{plan.status}</Badge>
                        </div>
                        <p className="text-xs text-[#534d4a] mt-1">
                          {plan.description}
                        </p>
                        <div className="text-[11px] text-[#6f6864] mt-1.5">
                          {plan.branch} · Renews {formatDateShort(plan.renewsAt)}
                        </div>
                      </div>
                    ))}

                    {profile.hourPackages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="p-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10"
                      >
                        <div className="flex justify-between gap-2">
                          <strong className="text-sm text-[#141214]">
                            {pkg.name}
                          </strong>
                          <Badge tone="mineral">
                            <span className="tabular-nums">
                              {pkg.hoursRemaining} / {pkg.totalHours}h left
                            </span>
                          </Badge>
                        </div>
                        <div className="text-[11px] text-[#6f6864] mt-1.5">
                          Valid until {formatDateShort(pkg.expiresAt)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          </div>

          <Modal
            open={deskModalOpen}
            onClose={() => setDeskModalOpen(false)}
            title="Present to KROO staff"
            subtitle={`${profile.fullName} · ${profile.memberId} · ${profile.branchName}`}
            maxWidth={400}
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="p-[18px] rounded-[18px] bg-white border border-[#141214]/15">
                <QrCodeSvg value={profile.qrCodeURL} size={224} />
              </div>
              <p className="text-xs text-[#534d4a]">
                Staff scan this code to log Daily Plus check-ins (+2 points), apply free drink credits, or link visit discounts.
              </p>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setDeskModalOpen(false)}
              >
                Done
              </Button>
            </div>
          </Modal>
        </div>
      )}
    </AppShell>
  );
}
