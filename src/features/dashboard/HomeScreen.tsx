import { useState } from 'react';
import { FullQrModal } from '../../components/brand/FullQrModal';
import { AppShell } from '../../components/layout/AppShell';
import { HomeSkeleton } from '../../components/ui/Skeleton';
import { ErrorState } from '../../components/ui/StateViews';
import { useAuth } from '../../context/authState';
import { useLab } from '../../context/labState';
import { useHomeData, type HomeDataPayload } from '../../hooks/useHomeData';
import { getFirstName, getTimeGreeting } from '../../lib/formatters';
import { useViewportClasses } from '../../lib/responsive';
import { useNavigate } from '../../lib/routerState';
import { BenefitsSummaryCard } from './BenefitsSummaryCard';
import { PointsHeroCard } from './PointsHeroCard';
import { QrQuickAccessCard } from './QrQuickAccessCard';
import { QuickActionsCard } from './QuickActionsCard';
import { RecentActivityPreview } from './RecentActivityPreview';
import { TierSummaryCard } from './TierSummaryCard';

function HomeContent({
  payload,
  onOpenQr,
}: {
  payload: HomeDataPayload;
  onOpenQr: () => void;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  return (
    <div className="flex flex-col gap-5">
      <div className={vp.dashboardSplit}>
        <div className="flex flex-col gap-5 min-w-0">
          <PointsHeroCard profile={payload.profile} />
          <TierSummaryCard tier={payload.profile.tier} />
          <QuickActionsCard upcomingBookingsCount={payload.upcomingBookingsCount} />
        </div>

        <div className="flex flex-col gap-5 min-w-0">
          <QrQuickAccessCard profile={payload.profile} onOpenQr={onOpenQr} />
          <BenefitsSummaryCard profile={payload.profile} />
        </div>
      </div>

      <RecentActivityPreview items={payload.activity} />
    </div>
  );
}

export function HomeScreen() {
  const { me } = useAuth();
  const navigate = useNavigate();
  const { data, cachedData, loading, error, reload } = useHomeData();
  const [qrOpen, setQrOpen] = useState(false);

  const greetingName = getFirstName(me?.fullName ?? 'Member');
  const title = `${getTimeGreeting()}, ${greetingName}`;
  const subtitle = me
    ? `${me.branchName} · ${me.email}`
    : 'Your KROO membership summary';

  const activeProfile = data?.profile ?? cachedData?.profile ?? null;

  return (
    <AppShell title={title} subtitle={subtitle}>
      {loading && <HomeSkeleton />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('/auth')}
          fallbackContent={
            cachedData ? (
              <HomeContent payload={cachedData} onOpenQr={() => setQrOpen(true)} />
            ) : undefined
          }
        />
      )}

      {!loading && !error && data && (
        <HomeContent payload={data} onOpenQr={() => setQrOpen(true)} />
      )}

      {activeProfile && (
        <FullQrModal
          open={qrOpen}
          onClose={() => setQrOpen(false)}
          qrCodeURL={activeProfile.qrCodeURL}
          fullName={activeProfile.fullName}
          memberId={activeProfile.memberId}
          branchName={activeProfile.branchName}
        />
      )}
    </AppShell>
  );
}
