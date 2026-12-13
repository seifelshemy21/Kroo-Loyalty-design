import { useState } from 'react';
import { IconLock, IconSignOut } from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge, TierBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError } from '../types/api';
import { formatDateShort, getInitials } from '../utils/formatters';
import { useViewportClasses } from '../utils/responsive';

export function ProfileScreen() {
  const { sessionEmail, dataVersion, signOut } = useAuth();
  const { navigate, showToast, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const [notifPoints, setNotifPoints] = useState(true);
  const [notifBookings, setNotifBookings] = useState(true);

  const { data, loading, error, reload } = useAsyncData(async () => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    const [me, profile] = await Promise.all([
      krooApiService.getMe(),
      krooApiService.getMemberProfile(sessionEmail),
    ]);
    return { me, profile };
  }, [sessionEmail, dataVersion]);

  const handleSignOut = async () => {
    await signOut();
    navigate('auth-email');
  };

  return (
    <AppShell
      title="Profile"
      subtitle="Member identity, preferences, and front-desk support"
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
          <Card variant="elevated">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#141214] text-[#f4f1ed] text-xl font-bold inline-flex items-center justify-center shrink-0">
                  {getInitials(data.profile.fullName)}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold text-[#141214]">
                      {data.profile.fullName}
                    </h2>
                    <TierBadge tier={data.profile.tier.tierName} />
                  </div>
                  <div className="text-sm text-[#534d4a] mt-0.5">
                    {data.me.email}
                  </div>
                  <div className="text-xs text-[#6f6864] mt-0.5">
                    {data.profile.memberId} · Home branch: {data.profile.branchName} (
                    {data.profile.branch})
                  </div>
                </div>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('membership-card')}
              >
                Open Membership Card
              </Button>
            </div>
          </Card>

          <div className={vp.grid2}>
            <Card variant="default">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-[#141214]">
                  Membership details
                </h3>
                <Badge tone="neutral">
                  <IconLock size={12} /> Managed at desk
                </Badge>
              </div>

              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between py-2 border-b border-[#141214]/10">
                  <dt className="text-[#534d4a]">Full name</dt>
                  <dd className="font-semibold text-[#141214]">
                    {data.profile.fullName}
                  </dd>
                </div>
                <div className="flex justify-between py-2 border-b border-[#141214]/10">
                  <dt className="text-[#534d4a]">Registered email</dt>
                  <dd className="font-semibold text-[#141214]">
                    {data.profile.email}
                  </dd>
                </div>
                <div className="flex justify-between py-2 border-b border-[#141214]/10">
                  <dt className="text-[#534d4a]">Member ID</dt>
                  <dd className="tabular-nums font-semibold text-[#141214]">
                    {data.profile.memberId}
                  </dd>
                </div>
                <div className="flex justify-between py-2 border-b border-[#141214]/10">
                  <dt className="text-[#534d4a]">Home branch</dt>
                  <dd className="font-semibold text-[#141214]">
                    {data.profile.branchName}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-[#534d4a]">Member since</dt>
                  <dd className="font-semibold text-[#141214]">
                    {formatDateShort(data.profile.memberSince)}
                  </dd>
                </div>
              </dl>

              <p className="text-xs text-[#6f6864] mt-3">
                Need to update your email or home branch? Ask staff at any KROO front desk.
              </p>
            </Card>

            <div className="flex flex-col gap-5">
              <Card variant="default">
                <h3 className="text-base font-bold text-[#141214] mb-3">
                  Notifications &amp; language
                </h3>

                <div className="flex flex-col gap-3">
                  <label className="flex items-center justify-between px-3 py-2.5 rounded-[10px] bg-[#faf8f5] cursor-pointer">
                    <div>
                      <div className="text-sm font-semibold text-[#141214]">
                        Points &amp; tier updates
                      </div>
                      <div className="text-xs text-[#6f6864]">
                        Check-in points and referral credits
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifPoints}
                      onChange={(e) => {
                        setNotifPoints(e.target.checked);
                        showToast('Notification preference updated', 'info');
                      }}
                    />
                  </label>

                  <label className="flex items-center justify-between px-3 py-2.5 rounded-[10px] bg-[#faf8f5] cursor-pointer">
                    <div>
                      <div className="text-sm font-semibold text-[#141214]">
                        Booking reminders
                      </div>
                      <div className="text-xs text-[#6f6864]">
                        Upcoming room reservations and invoices
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifBookings}
                      onChange={(e) => {
                        setNotifBookings(e.target.checked);
                        showToast('Notification preference updated', 'info');
                      }}
                    />
                  </label>

                  <div className="px-3 py-2.5 rounded-[10px] bg-[#faf8f5] flex justify-between items-center">
                    <span className="text-sm font-semibold text-[#141214]">
                      App language
                    </span>
                    <span className="text-xs text-[#534d4a]">
                      English · <span className="kroo-arabic">العربية قريباً</span>
                    </span>
                  </div>
                </div>
              </Card>

              <Card variant="default">
                <h3 className="text-base font-bold text-[#141214] mb-2">
                  Help &amp; about KROO
                </h3>
                <p className="text-xs text-[#534d4a]">
                  Questions about your membership, points, or invoices? Contact KROO at work@kroo.cc or speak with the front desk.
                </p>
                <p className="text-[11px] text-[#6f6864] mt-2.5">
                  KROO’s name, logo and brand assets © KROO Creative Collective.
                </p>

                <div className="mt-4">
                  <Button
                    variant="secondary"
                    fullWidth
                    leftIcon={<IconSignOut size={16} />}
                    onClick={() => void handleSignOut()}
                  >
                    Sign out
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
