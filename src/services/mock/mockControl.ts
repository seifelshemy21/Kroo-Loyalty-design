import {
  getSamplePersonasMeta,
  resetMockStore,
} from '../../mocks/mockStore';
import type {
  LabStateOverride,
  LatencyMode,
  SamplePersonaMeta,
} from '../../types/lab';

interface LabSimulatorConfig {
  stateOverride: LabStateOverride;
  latencyMode: LatencyMode;
}

const config: LabSimulatorConfig = {
  stateOverride: 'normal',
  latencyMode: 'realistic',
};

export function setLabStateOverride(override: LabStateOverride): void {
  config.stateOverride = override;
}

export function getLabStateOverride(): LabStateOverride {
  return config.stateOverride;
}

export function setLabLatencyMode(mode: LatencyMode): void {
  config.latencyMode = mode;
}

export function getLabLatencyMode(): LatencyMode {
  return config.latencyMode;
}

export function listSamplePersonas(): SamplePersonaMeta[] {
  return getSamplePersonasMeta();
}

export function resetAllMockData(): void {
  resetMockStore();
}

export async function simulateNetworkDelay(customMs?: number): Promise<void> {
  if (config.stateOverride === 'loading') {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 60000);
    });
    return;
  }

  let delay = customMs ?? 280;
  if (config.latencyMode === 'instant') delay = 30;
  if (config.latencyMode === 'slow') delay = 1000;

  await new Promise<void>((resolve) => {
    setTimeout(resolve, delay);
  });
}
