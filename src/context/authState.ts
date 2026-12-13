import { createContext, useContext } from 'react';
import type { MeResponse } from '../types/api';
import type { SamplePersonaId } from '../types/lab';

export interface AuthContextValue {
  me: MeResponse | null;
  sessionEmail: string | null;
  pendingOtpEmail: string;
  isAuthenticated: boolean;
  authLoading: boolean;
  authError: string | null;
  dataVersion: number;
  bumpDataVersion: () => void;
  setPendingOtpEmail: (email: string) => void;
  requestOtp: (email: string) => Promise<boolean>;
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
