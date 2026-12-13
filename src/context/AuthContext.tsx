import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { authService } from '../services/authService';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError, type MeResponse } from '../types/api';
import type { SamplePersonaId } from '../types/lab';
import { AuthContext } from './authState';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<MeResponse | null>(null);
  const [sessionEmail, setSessionEmail] = useState<string | null>(
    authService.getSession()?.email ?? null,
  );
  const [pendingOtpEmail, setPendingOtpEmail] = useState<string>(
    'nour.sample@kroo.test',
  );
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [dataVersion, setDataVersion] = useState<number>(0);

  const bumpDataVersion = useCallback(() => {
    setDataVersion((v) => v + 1);
  }, []);

  useEffect(() => {
    const session = authService.getSession();
    if (!session) return;

    let cancelled = false;
    krooApiService
      .getMe()
      .then((meRes) => {
        if (!cancelled) {
          setMe(meRes);
          setSessionEmail(meRes.email);
          setAuthError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled && err instanceof KrooApiError && err.status === 401) {
          setMe(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const requestOtp = useCallback(async (email: string) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await authService.sendOtp(email);
      setPendingOtpEmail(res.email);
      return true;
    } catch (err) {
      const msg =
        err instanceof KrooApiError
          ? err.error
          : 'Could not send verification code. Try again.';
      setAuthError(msg);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const verifyOtpCode = useCallback(async (email: string, code: string) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const session = await authService.verifyOtp(email, code);
      setSessionEmail(session.email);
      const meRes = await krooApiService.getMe();
      setMe(meRes);
      setDataVersion((v) => v + 1);
      return true;
    } catch (err) {
      const msg =
        err instanceof KrooApiError
          ? err.error
          : 'Verification failed. Please check your code.';
      setAuthError(msg);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthLoading(true);
    try {
      await authService.signOut();
      setMe(null);
      setSessionEmail(null);
      setAuthError(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const switchSampleMember = useCallback(async (personaId: SamplePersonaId) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const session = await authService.switchSampleSession(personaId);
      setSessionEmail(session.email);
      setPendingOtpEmail(session.email);
      const meRes = await krooApiService.getMe();
      setMe(meRes);
      setDataVersion((v) => v + 1);
    } catch (err) {
      const msg =
        err instanceof KrooApiError
          ? err.error
          : 'Could not switch sample member.';
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  return (
    <AuthContext.Provider
      value={{
        me,
        sessionEmail,
        pendingOtpEmail,
        isAuthenticated: Boolean(me && sessionEmail),
        authLoading,
        authError,
        dataVersion,
        bumpDataVersion,
        setPendingOtpEmail,
        requestOtp,
        verifyOtpCode,
        signOut,
        switchSampleMember,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
