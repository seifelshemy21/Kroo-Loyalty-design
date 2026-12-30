import { StudioBar } from '../components/layout/StudioBar';
import { Toast } from '../components/ui/Toast';
import { AuthProvider } from '../context/AuthContext';
import { LabProvider } from '../context/LabContext';
import { useLab } from '../context/labState';
import { AccountScreen } from '../features/account/AccountScreen';
import { AuthEmailScreen } from '../features/auth/AuthEmailScreen';
import { AuthOtpScreen } from '../features/auth/AuthOtpScreen';
import { AuthRegisterScreen } from '../features/auth/AuthRegisterScreen';
import { BookingsScreen } from '../features/bookings/BookingsScreen';
import { CafeMenuScreen } from '../features/cafe/CafeMenuScreen';
import { CafeProductDetailScreen } from '../features/cafe/CafeProductDetailScreen';
import { ActivityScreen } from '../features/dashboard/ActivityScreen';
import { HomeScreen } from '../features/dashboard/HomeScreen';
import { DesignReviewScreen } from '../features/lab/DesignReviewScreen';
import { DesignSystemScreen } from '../features/lab/DesignSystemScreen';
import { RewardsScreen } from '../features/rewards/RewardsScreen';
import { RouterProvider } from '../lib/router';
import { matchCafeProductPath, useLocation } from '../lib/routerState';
import type { ViewportPreset } from '../types/lab';

const VIEWPORT_WIDTH: Record<ViewportPreset, string | undefined> = {
  auto: undefined,
  desktop: '1440px',
  laptop: '1024px',
  tablet: '768px',
  'mobile-lg': '430px',
  mobile: '375px',
  'mobile-sm': '320px',
};

function ScreenRouter() {
  const { pathname } = useLocation();
  const cafeProductId = matchCafeProductPath(pathname);

  if (cafeProductId) {
    return <CafeProductDetailScreen productId={cafeProductId} />;
  }

  switch (pathname) {
    case '/review':
      return <DesignReviewScreen />;
    case '/design-system':
      return <DesignSystemScreen />;
    case '/auth':
      return <AuthEmailScreen />;
    case '/auth/register':
      return <AuthRegisterScreen />;
    case '/auth/otp':
      return <AuthOtpScreen />;
    case '/activity':
      return <ActivityScreen />;
    case '/rewards':
      return <RewardsScreen />;
    case '/cafe':
      return <CafeMenuScreen />;
    case '/bookings':
      return <BookingsScreen />;
    case '/account':
      return <AccountScreen />;
    case '/':
    default:
      return <HomeScreen />;
  }
}

function LabWorkspace() {
  const { viewportPreset, toast, dismissToast } = useLab();
  const constrainedWidth = VIEWPORT_WIDTH[viewportPreset];
  const isConstrained = Boolean(constrainedWidth);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isConstrained ? 'bg-stage' : 'bg-canvas'
      }`}
    >
      <StudioBar />

      <div
        className={`flex-1 flex justify-center ${
          isConstrained ? 'py-5 px-4 pb-9 overflow-x-auto' : 'p-0'
        }`}
      >
        <div
          className={`w-full min-h-[calc(100vh-50px)] bg-canvas text-ink relative ${
            isConstrained
              ? 'rounded-token-xl border border-token-default shadow-token-lg overflow-hidden min-h-[780px] shrink-0'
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
    <RouterProvider>
      <AuthProvider>
        <LabProvider>
          <LabWorkspace />
        </LabProvider>
      </AuthProvider>
    </RouterProvider>
  );
}
