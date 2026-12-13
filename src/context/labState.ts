import { createContext, useContext } from 'react';
import type { PerkCode } from '../types/api';
import type {
  LabStateOverride,
  LatencyMode,
  SamplePersonaId,
  SamplePersonaMeta,
  ScreenId,
  ToastNotice,
  ViewportPreset,
} from '../types/lab';

export interface LabContextValue {
  activeScreen: ScreenId;
  previousScreen: ScreenId;
  selectedPerk: PerkCode;
  viewportPreset: ViewportPreset;
  stateOverride: LabStateOverride;
  latencyMode: LatencyMode;
  activePersonaId: SamplePersonaId;
  personasMeta: SamplePersonaMeta[];
  studioBarExpanded: boolean;
  toast: ToastNotice | null;
  navigate: (screen: ScreenId) => void;
  goBack: () => void;
  openRedeemPreview: (perk: PerkCode) => void;
  setViewportPreset: (preset: ViewportPreset) => void;
  setStateOverride: (override: LabStateOverride) => void;
  setLatencyMode: (mode: LatencyMode) => void;
  selectPersona: (personaId: SamplePersonaId, targetScreen?: ScreenId) => Promise<void>;
  resetDemo: () => Promise<void>;
  setStudioBarExpanded: (expanded: boolean) => void;
  showToast: (message: string, tone?: ToastNotice['tone']) => void;
  dismissToast: () => void;
}

export const LabContext = createContext<LabContextValue | null>(null);

export function useLab() {
  const ctx = useContext(LabContext);
  if (!ctx) throw new Error('useLab must be used inside LabProvider');
  return ctx;
}
