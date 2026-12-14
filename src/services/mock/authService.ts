import {
  findPersonaByEmail,
  getDatasetByPersona,
} from '../../mocks/mockStore';
import { KrooApiError } from '../../types/api';
import type { SamplePersonaId } from '../../types/lab';
import { simulateNetworkDelay } from './mockControl';
import type { AuthService, AuthSession } from './types';

let currentSession: AuthSession | null = {
  accessToken: 'mock-jwt-nour-sample',
  email: 'nour.sample@kroo.test',
  signedInAt: '2026-12-13T10:40:00Z',
};

export const authService: AuthService = {
  async sendOtp(email: string) {
    const trimmed = email.trim().toLowerCase();
    await simulateNetworkDelay(320);
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      throw new KrooApiError(
        422,
        'Enter a valid email address to receive your 6-digit sign-in code.',
      );
    }
    return {
      email: trimmed,
      expiresInSeconds: 300,
    };
  },

  async verifyOtp(email: string, code: string) {
    const trimmedEmail = email.trim().toLowerCase();
    const cleanCode = code.trim();
    await simulateNetworkDelay(360);

    if (!/^\d{6}$/.test(cleanCode)) {
      throw new KrooApiError(422, 'Enter all 6 digits from your email.');
    }

    if (cleanCode === '000000') {
      throw new KrooApiError(
        401,
        'That 6-digit code is incorrect or expired. Request a new code to try again.',
      );
    }

    const personaId = findPersonaByEmail(trimmedEmail);
    const session: AuthSession = {
      accessToken: `mock-jwt-${personaId ?? 'unregistered'}-${Date.now()}`,
      email: trimmedEmail,
      signedInAt: new Date().toISOString(),
    };
    currentSession = session;
    return session;
  },

  getSession() {
    return currentSession;
  },

  async signOut() {
    await simulateNetworkDelay(140);
    currentSession = null;
  },

  async switchSampleSession(personaId: SamplePersonaId) {
    await simulateNetworkDelay(100);
    const dataset = getDatasetByPersona(personaId);
    const session: AuthSession = {
      accessToken: `mock-jwt-${personaId}-${Date.now()}`,
      email: dataset.me.email,
      signedInAt: new Date().toISOString(),
    };
    currentSession = session;
    return session;
  },
};
