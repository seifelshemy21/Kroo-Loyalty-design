import type { SamplePersonaId } from '../types/lab';
import {
  INITIAL_DATASETS,
  SAMPLE_PERSONAS_META,
  type MockMemberDataset,
} from './seedData';

function cloneDatasets(): Record<SamplePersonaId, MockMemberDataset> {
  return structuredClone(INITIAL_DATASETS);
}

let store: Record<SamplePersonaId, MockMemberDataset> = cloneDatasets();

export function getSamplePersonasMeta() {
  return SAMPLE_PERSONAS_META;
}

export function findPersonaByEmail(email: string): SamplePersonaId | null {
  const normalized = email.trim().toLowerCase();
  const match = (Object.keys(store) as SamplePersonaId[]).find(
    (id) => store[id].me.email.toLowerCase() === normalized,
  );
  return match ?? null;
}

export function getDatasetByPersona(personaId: SamplePersonaId): MockMemberDataset {
  return store[personaId];
}

export function getDatasetByEmail(email: string): MockMemberDataset | null {
  const id = findPersonaByEmail(email);
  return id ? store[id] : null;
}

export function resetMockStore(): void {
  store = cloneDatasets();
}
