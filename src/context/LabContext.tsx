import { useCallback, useState, type ReactNode } from 'react';
import {
  listSamplePersonas,
  resetAllMockData,
  setLabLatencyMode,
  setLabStateOverride,
} from '../services/mockControl';
import type { PerkCode } from '../types/api';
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

export function LabProvider({ children }: { children: ReactNode }) {
  const { switchSampleMember, bumpDataVersion } = useAuth();
  const [activeScreen, setActiveScreen] = useState<ScreenId>('overview');
  const [previousScreen, setPreviousScreen] = useState<ScreenId>('design-review');
  const [selectedPerk, setSelectedPerk] = useState<PerkCode>('All Drinks');
  const [viewportPreset, setViewportPreset] = useState<ViewportPreset>('auto');
  const [stateOverride, setStateOverrideState] = useState<LabStateOverride>('normal');
  const [latencyMode, setLatencyModeState] = useState<LatencyMode>('realistic');
  const [activePersonaId, setActivePersonaId] = useState<SamplePersonaId>('nour');
  const [studioBarExpanded, setStudioBarExpanded] = useState<boolean>(true);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const personasMeta = listSamplePersonas();

  const showToast = useCallback(
    (message: string, tone: ToastNotice['tone'] = 'success') => {
      const id = String(Date.now());
      setToast({ id, message, tone });
      setTimeout(() => {
        setToast((curr) => (curr?.id === id ? null : curr));
      }, 3600);
    },
    [],
  );

  const dismissToast = useCallback(() => setToast(null), []);

  const navigate = useCallback(
    (screen: ScreenId) => {
      setPreviousScreen(activeScreen);
      setActiveScreen(screen);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeScreen],
  );

  const goBack = useCallback(() => {
    setActiveScreen(previousScreen === activeScreen ? 'overview' : previousScreen);
  }, [activeScreen, previousScreen]);

  const openRedeemPreview = useCallback(
    (perk: PerkCode) => {
      setSelectedPerk(perk);
      setPreviousScreen(activeScreen);
      setActiveScreen('redeem-preview');
    },
    [activeScreen],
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
        setPreviousScreen(activeScreen);
        setActiveScreen(targetScreen);
      }
      const meta = personasMeta.find((p) => p.id === personaId);
      if (meta) {
        showToast(`Switched sample member to ${meta.fullName} (${meta.tierName})`, 'info');
      }
    },
    [activeScreen, personasMeta, showToast, switchSampleMember],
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
        previousScreen,
        selectedPerk,
        viewportPreset,
        stateOverride,
        latencyMode,
        activePersonaId,
        personasMeta,
        studioBarExpanded,
        toast,
        navigate,
        goBack,
        openRedeemPreview,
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
