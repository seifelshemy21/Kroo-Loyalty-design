import { StudioBar } from './components/layout/StudioBar';
import { Toast } from './components/ui/Toast';
import { AuthProvider } from './context/AuthContext';
import { LabProvider } from './context/LabContext';
import { useLab } from './context/labState';
import { ActivityScreen } from './screens/ActivityScreen';
import { AuthEmailScreen } from './screens/AuthEmailScreen';
import { AuthOtpScreen } from './screens/AuthOtpScreen';
import { BookingsScreen } from './screens/BookingsScreen';
import { DesignReviewScreen } from './screens/DesignReviewScreen';
import { DesignSystemScreen } from './screens/DesignSystemScreen';
import { LoyaltyTiersScreen } from './screens/LoyaltyTiersScreen';
import { MembershipCardScreen } from './screens/MembershipCardScreen';
import { OverviewScreen } from './screens/OverviewScreen';
import { PaymentsInvoicesScreen } from './screens/PaymentsInvoicesScreen';
import { PointsHistoryScreen } from './screens/PointsHistoryScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { RedeemPreviewScreen } from './screens/RedeemPreviewScreen';
import { RewardsCatalogScreen } from './screens/RewardsCatalogScreen';
import type { ViewportPreset } from './types/lab';

const VIEWPORT_WIDTH: Record<ViewportPreset, string | undefined> = {
  auto: undefined,
  desktop: '1440px',
  laptop: '1280px',
  tablet: '768px',
  mobile: '390px',
};

function ScreenRouter() {
  const { activeScreen } = useLab();

  switch (activeScreen) {
    case 'design-review':
      return <DesignReviewScreen />;
    case 'design-system':
      return <DesignSystemScreen />;
    case 'auth-email':
      return <AuthEmailScreen />;
    case 'auth-otp':
      return <AuthOtpScreen />;
    case 'overview':
      return <OverviewScreen />;
    case 'membership-card':
      return <MembershipCardScreen />;
    case 'loyalty-tiers':
      return <LoyaltyTiersScreen />;
    case 'points-history':
      return <PointsHistoryScreen />;
    case 'rewards':
      return <RewardsCatalogScreen />;
    case 'redeem-preview':
      return <RedeemPreviewScreen />;
    case 'bookings':
      return <BookingsScreen />;
    case 'activity':
      return <ActivityScreen />;
    case 'payments':
      return <PaymentsInvoicesScreen />;
    case 'profile':
      return <ProfileScreen />;
    default:
      return <OverviewScreen />;
  }
}

function LabWorkspace() {
  const { viewportPreset, toast, dismissToast } = useLab();
  const constrainedWidth = VIEWPORT_WIDTH[viewportPreset];
  const isConstrained = Boolean(constrainedWidth);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isConstrained ? 'bg-[#e7e2dc]' : 'bg-[#f4f1ed]'
      }`}
    >
      <StudioBar />

      <div
        className={`flex-1 flex justify-center ${
          isConstrained ? 'py-5 px-4 pb-9 overflow-x-auto' : 'p-0'
        }`}
      >
        <div
          className={`w-full min-h-[calc(100vh-50px)] bg-[#f4f1ed] text-[#141214] relative ${
            isConstrained
              ? 'rounded-[18px] border border-[#141214]/15 shadow-2xl overflow-hidden min-h-[820px] shrink-0'
              : ''
          }`}
          style={
            constrainedWidth
              ? { width: constrainedWidth, maxWidth: constrainedWidth }
              : undefined
          }
        >
          <ScreenRouter />
        </div>
      </div>

      <Toast notice={toast} onDismiss={dismissToast} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LabProvider>
        <LabWorkspace />
      </LabProvider>
    </AuthProvider>
  );
}
