import { useId, useState } from 'react';
import { FullQrModal } from '../../components/brand/FullQrModal';
import { AppShell } from '../../components/layout/AppShell';
import { SegmentedControl, TabPanel } from '../../components/ui/SegmentedControl';
import { AccountSkeleton } from '../../components/ui/Skeleton';
import { ErrorState } from '../../components/ui/StateViews';
import { useAuth } from '../../context/authState';
import { useLab } from '../../context/labState';
import { useAccountData, type AccountDataPayload } from '../../hooks/useAccountData';
import { useNavigate, useSearchParams } from '../../lib/routerState';
import { AccountOverviewTab } from './AccountOverviewTab';
import { BillingTab } from './BillingTab';
import { MembershipCardTab } from './MembershipCardTab';
import { SettingsTab } from './SettingsTab';

type AccountTab = 'overview' | 'card' | 'billing' | 'settings';

function AccountContent({
  payload,
  activeTab,
  onTabChange,
  onOpenFullQr,
  onSignOut,
}: {
  payload: AccountDataPayload;
  activeTab: AccountTab;
  onTabChange: (next: AccountTab) => void;
  onOpenFullQr: () => void;
  onSignOut: () => void;
}) {
  const idPrefix = useId();
  const { profile, openBalance, invoices, payments } = payload;

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div>
        <SegmentedControl
          idPrefix={idPrefix}
          ariaLabel="Account sections"
          fullWidthMobile
          value={activeTab}
          onChange={onTabChange}
          options={[
            { value: 'overview', label: 'Profile' },
            { value: 'card', label: 'Card' },
            { value: 'billing', label: 'Billing', count: invoices.length },
            { value: 'settings', label: 'Settings' },
          ]}
        />
      </div>

      <TabPanel idPrefix={idPrefix} value="overview" activeValue={activeTab}>
        <AccountOverviewTab
          profile={profile}
          onOpenCard={() => onTabChange('card')}
          onSignOut={onSignOut}
        />
      </TabPanel>

      <TabPanel idPrefix={idPrefix} value="card" activeValue={activeTab}>
        <MembershipCardTab profile={profile} onOpenFullQr={onOpenFullQr} />
      </TabPanel>

      <TabPanel idPrefix={idPrefix} value="billing" activeValue={activeTab}>
        <BillingTab
          openBalance={openBalance}
          invoices={invoices}
          payments={payments}
        />
      </TabPanel>

      <TabPanel idPrefix={idPrefix} value="settings" activeValue={activeTab}>
        <SettingsTab onSignOut={onSignOut} />
      </TabPanel>
    </div>
  );
}

export function AccountScreen() {
  const { signOut } = useAuth();
  const { showToast } = useLab();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, cachedData, loading, error, reload } = useAccountData();
  const [qrOpen, setQrOpen] = useState(false);

  const rawTab = searchParams.get('tab');
  const activeTab: AccountTab =
    rawTab === 'card' || rawTab === 'billing' || rawTab === 'settings'
      ? rawTab
      : 'overview';

  const handleTabChange = (next: AccountTab) => {
    setSearchParams({ tab: next === 'overview' ? null : next });
  };

  const handleSignOut = async () => {
    await signOut();
    showToast('Signed out of KROO Loyalty', 'info');
    navigate('/auth');
  };

  const activeProfile = data?.profile ?? cachedData?.profile ?? null;

  return (
    <AppShell
      title="Account"
      subtitle="Membership profile, front-desk card & QR, billing, and preferences"
    >
      {loading && <AccountSkeleton />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('/auth')}
          fallbackContent={
            cachedData ? (
              <AccountContent
                payload={cachedData}
                activeTab={activeTab}
                onTabChange={handleTabChange}
                onOpenFullQr={() => setQrOpen(true)}
                onSignOut={() => void handleSignOut()}
              />
            ) : undefined
          }
        />
      )}

      {!loading && !error && data && (
        <AccountContent
          payload={data}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onOpenFullQr={() => setQrOpen(true)}
          onSignOut={() => void handleSignOut()}
        />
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
