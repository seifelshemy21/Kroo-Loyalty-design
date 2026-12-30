import { useEffect, useState, type FormEvent } from 'react';
import { KrooPatternOverlay } from '../../components/brand/BrandAssets';
import { IconArrowLeft, IconMail } from '../../components/icons/Icons';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { OtpInput } from '../../components/ui/OtpInput';
import { SampleDataBanner } from '../../components/ui/StateViews';
import { useAuth } from '../../context/authState';
import { useLab } from '../../context/labState';
import { useNavigate } from '../../lib/routerState';

export function AuthOtpScreen() {
  const {
    pendingOtpEmail,
    pendingAuthMode,
    requestOtp,
    resendRegistration,
    clearPendingRegistration,
    verifyOtpCode,
    authLoading,
    authError,
    clearAuthError,
  } = useAuth();
  const { showToast } = useLab();
  const navigate = useNavigate();

  const [code, setCode] = useState('482910');
  const [secondsLeft, setSecondsLeft] = useState(45);

  const isRegisterMode = pendingAuthMode === 'register';
  const hintCopy = isRegisterMode
    ? 'We sent a code to your email. No code? Check spam.'
    : 'If this email has a KROO membership, a code is on its way. No code? Check spam, or register.';

  const handleBack = () => {
    clearAuthError();
    if (isRegisterMode) {
      clearPendingRegistration();
      navigate('/auth/register');
    } else {
      navigate('/auth');
    }
  };

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await verifyOtpCode(pendingOtpEmail, code);
    if (ok) {
      showToast('Signed in to KROO Loyalty');
      navigate('/');
    }
  };

  const handleResend = async () => {
    clearAuthError();
    const ok = isRegisterMode
      ? await resendRegistration()
      : await requestOtp(pendingOtpEmail);
    if (ok) {
      setSecondsLeft(45);
      showToast(
        isRegisterMode
          ? `Sent a new 6-digit registration code to ${pendingOtpEmail}`
          : `Sent a new 6-digit code to ${pendingOtpEmail}`,
        'info',
      );
    }
  };

  return (
    <main className="min-h-[calc(100vh-50px)] bg-canvas relative overflow-hidden flex flex-col items-center justify-center px-4 sm:px-6 py-8">
      <KrooPatternOverlay variant="open" opacity={0.08} />
      <div className="relative z-10 w-full max-w-[440px] flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<IconArrowLeft size={16} />}
            onClick={handleBack}
          >
            Back
          </Button>
          <span className="w-16" aria-hidden="true" />
        </div>

        <Card variant="elevated" className="py-7 px-5 sm:px-6">
          <div className="flex flex-col items-center text-center gap-2.5">
            <div className="w-12 h-12 rounded-token-lg bg-surface-tint text-accent inline-flex items-center justify-center">
              <IconMail size={24} />
            </div>

            <h1 className="text-2xl font-bold text-ink">Check your email</h1>
            <p className="text-sm text-ink-secondary">
              Enter the 6-digit code sent to <strong className="text-ink">{pendingOtpEmail}</strong>
            </p>
          </div>

          <AlertBanner tone="info" className="mt-5">
            {hintCopy}
          </AlertBanner>

          <form
            onSubmit={(e) => void handleSubmit(e)}
            className="flex flex-col gap-5 mt-5"
          >
            <OtpInput
              value={code}
              onChange={(val) => {
                clearAuthError();
                setCode(val);
              }}
              disabled={authLoading}
              error={authError ?? undefined}
            />

            {authError && <AlertBanner tone="error">{authError}</AlertBanner>}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={authLoading}
              disabled={code.length < 6}
            >
              Sign in
            </Button>
          </form>

          <div className="mt-4 flex flex-col items-center gap-2 text-xs text-ink-muted">
            {secondsLeft > 0 ? (
              <span className="tabular-nums">
                Resend code in 00:{String(secondsLeft).padStart(2, '0')}
              </span>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => void handleResend()}>
                Resend code
              </Button>
            )}

            <button
              type="button"
              onClick={handleBack}
              className="text-accent font-semibold text-xs min-h-[44px] sm:min-h-[36px] px-3 hover:underline"
            >
              Change email
            </button>
          </div>
        </Card>

        <div className="flex flex-col items-center">
          <SampleDataBanner label="Mock OTP: any 6 digits sign in · 000000 tests invalid code" />
        </div>
      </div>
    </main>
  );
}
