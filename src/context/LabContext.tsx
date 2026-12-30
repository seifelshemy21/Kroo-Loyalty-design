import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { matchCafeProductPath, useLocation, useNavigate } from '../lib/routerState';
import {
  listSamplePersonas,
  resetAllMockData,
  setLabLatencyMode,
  setLabStateOverride,
} from '../services/mock';
import type {
  LabStateOverride,
  LatencyMode,
  SamplePersonaId,
  ScreenId,
  ToastNotice,
  ViewportPreset,
} from '../types/lab';
import { useAuth } from './authState';
import { LabContext } from './labState';

const SCREEN_PATHS: Record<ScreenId, string> = {
  home: '/',
  rewards: '/rewards',
  cafe: '/cafe',
  'cafe-product': '/cafe/product/flat-white',
  bookings: '/bookings',
  account: '/account',
  activity: '/activity',
  'auth-email': '/auth',
  'auth-register': '/auth/register',
  'auth-otp': '/auth/otp',
  'design-review': '/review',
  'design-system': '/design-system',
};

function resolveScreenFromPath(pathname: string): ScreenId {
  if (matchCafeProductPath(pathname)) return 'cafe-product';
  switch (pathname) {
    case '/':
      return 'home';
    case '/rewards':
      return 'rewards';
    case '/cafe':
      return 'cafe';
    case '/bookings':
      return 'bookings';
    case '/account':
      return 'account';
    case '/activity':
      return 'activity';
    case '/auth':
      return 'auth-email';
    case '/auth/register':
      return 'auth-register';
    case '/auth/otp':
      return 'auth-otp';
    case '/review':
      return 'design-review';
    case '/design-system':
      return 'design-system';
    default:
      return 'home';
  }
}

export function LabProvider({ children }: { children: ReactNode }) {
  const { switchSampleMember, bumpDataVersion } = useAuth();
  const { pathname } = useLocation();
  const routerNavigate = useNavigate();

  const [viewportPreset, setViewportPreset] = useState<ViewportPreset>('auto');
  const [stateOverride, setStateOverrideState] = useState<LabStateOverride>('normal');
  const [latencyMode, setLatencyModeState] = useState<LatencyMode>('realistic');
  const [activePersonaId, setActivePersonaId] = useState<SamplePersonaId>('nour');
  const [studioBarExpanded, setStudioBarExpanded] = useState<boolean>(true);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const personasMeta = useMemo(() => listSamplePersonas(), []);
  const activeScreen = useMemo(() => resolveScreenFromPath(pathname), [pathname]);

  const showToast = useCallback(
    (message: string, tone: ToastNotice['tone'] = 'success') => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
      const id = String(Date.now());
      setToast({ id, message, tone });
      // Keep error notifications visible until explicitly dismissed
      if (tone !== 'error') {
        toastTimerRef.current = window.setTimeout(() => {
          setToast((curr) => (curr?.id === id ? null : curr));
        }, 4500);
      }
    },
    [],
  );

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const navigateScreen = useCallback(
    (screen: ScreenId, search?: string) => {
      const base = SCREEN_PATHS[screen] ?? '/';
      const url = search ? `${base}?${search.replace(/^\?/, '')}` : base;
      routerNavigate(url);
    },
    [routerNavigate],
  );

  const setStateOverride = useCallback(
    (override: LabStateOverride) => {
      setLabStateOverride(override);
      setStateOverrideState(override);
      bumpDataVersion();
    },
    [bumpDataVersion],
  );

  const setLatencyMode = useCallback((mode: LatencyMode) => {
    setLabLatencyMode(mode);
    setLatencyModeState(mode);
  }, []);

  const selectPersona = useCallback(
    async (personaId: SamplePersonaId, targetScreen?: ScreenId) => {
      setLabStateOverride('normal');
      setStateOverrideState('normal');
      setActivePersonaId(personaId);
      await switchSampleMember(personaId);
      if (targetScreen) {
        navigateScreen(targetScreen);
      }
      const meta = personasMeta.find((p) => p.id === personaId);
      if (meta) {
        showToast(`Switched sample member to ${meta.fullName} (${meta.tierName})`, 'info');
      }
    },
    [navigateScreen, personasMeta, showToast, switchSampleMember],
  );

  const resetDemo = useCallback(async () => {
    resetAllMockData();
    setLabStateOverride('normal');
    setStateOverrideState('normal');
    await switchSampleMember(activePersonaId);
    bumpDataVersion();
    showToast('Sample prototype balances and history reset', 'info');
  }, [activePersonaId, bumpDataVersion, showToast, switchSampleMember]);

  return (
    <LabContext.Provider
      value={{
        activeScreen,
        pathname,
        viewportPreset,
        stateOverride,
        latencyMode,
        activePersonaId,
        personasMeta,
        studioBarExpanded,
        toast,
        navigateScreen,
        setViewportPreset,
        setStateOverride,
        setLatencyMode,
        selectPersona,
        resetDemo,
        setStudioBarExpanded,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </LabContext.Provider>
  );
}
