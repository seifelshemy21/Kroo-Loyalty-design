import { createContext, useContext } from 'react';
import type { MeResponse, RegistrationFormDraft } from '../types/api';
import type { SamplePersonaId } from '../types/lab';

export type PendingAuthMode = 'signin' | 'register';

export interface AuthContextValue {
  me: MeResponse | null;
  sessionEmail: string | null;
  pendingOtpEmail: string;
  pendingAuthMode: PendingAuthMode;
  pendingRegistration: RegistrationFormDraft | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  authError: string | null;
  dataVersion: number;
  bumpDataVersion: () => void;
  setPendingOtpEmail: (email: string) => void;
  requestOtp: (email: string) => Promise<boolean>;
  requestRegistration: (draft: RegistrationFormDraft) => Promise<boolean>;
  resendRegistration: () => Promise<boolean>;
  clearPendingRegistration: () => void;
  verifyOtpCode: (email: string, code: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  switchSampleMember: (personaId: SamplePersonaId) => Promise<void>;
  clearAuthError: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
