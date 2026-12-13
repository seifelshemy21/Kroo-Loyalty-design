import { useEffect, useState, type FormEvent } from 'react';
import { KrooLogo } from '../components/brand/BrandAssets';
import { IconAlert, IconArrowLeft, IconMail } from '../components/icons/Icons';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { OtpInput } from '../components/ui/OtpInput';
import { SampleDataBanner } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';

export function AuthOtpScreen() {
  const {
    pendingOtpEmail,
    requestOtp,
    verifyOtpCode,
    authLoading,
    authError,
    clearAuthError,
  } = useAuth();
  const { navigate, showToast } = useLab();

  const [code, setCode] = useState('482910');
  const [secondsLeft, setSecondsLeft] = useState(45);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await verifyOtpCode(pendingOtpEmail, code);
    if (ok) {
      showToast('Signed in to KROO Loyalty');
      navigate('overview');
    }
  };

  const handleResend = async () => {
    clearAuthError();
    const ok = await requestOtp(pendingOtpEmail);
    if (ok) {
      setSecondsLeft(45);
      showToast(`Sent a new 6-digit code to ${pendingOtpEmail}`, 'info');
    }
  };

  return (
    <div className="min-h-[740px] bg-[#f4f1ed] flex flex-col items-center justify-center px-5 py-8">
      <div className="w-full max-w-[440px] flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<IconArrowLeft size={16} />}
            onClick={() => {
              clearAuthError();
              navigate('auth-email');
            }}
          >
            Back
          </Button>
          <KrooLogo variant="primary" height={22} />
          <span className="w-16" />
        </div>

        <Card variant="elevated" className="py-7 px-6">
          <div className="flex flex-col items-center text-center gap-2.5">
            <div className="w-[52px] h-[52px] rounded-2xl bg-[#f8ebe5] text-[#a52517] inline-flex items-center justify-center">
              <IconMail size={24} />
            </div>

            <h1 className="text-2xl font-bold text-[#141214]">Check your email</h1>
            <p className="text-sm text-[#534d4a]">
              We sent a 6-digit code to <strong>{pendingOtpEmail}</strong>
            </p>
          </div>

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
            />

            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 px-3.5 py-3 rounded-[10px] bg-[#f9ebe9] border border-[#a52517]/30 text-[#a52517] text-xs font-semibold"
              >
                <IconAlert size={16} className="shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={authLoading}
              disabled={code.length < 6}
            >
              Verify and sign in
            </Button>
          </form>

          <div className="mt-4 flex flex-col items-center gap-2 text-xs text-[#6f6864]">
            {secondsLeft > 0 ? (
              <span className="tabular-nums">
                Resend code in 00:{String(secondsLeft).padStart(2, '0')}
              </span>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => void handleResend()}>
                Resend 6-digit code
              </Button>
            )}

            <button
              type="button"
              onClick={() => {
                clearAuthError();
                navigate('auth-email');
              }}
              className="text-[#a52517] font-semibold text-xs hover:underline"
            >
              Change email
            </button>
          </div>
        </Card>

        <div className="flex flex-col items-center gap-1.5">
          <SampleDataBanner label="Prototype hint: any 6 digits sign in · 000000 tests invalid code" />
        </div>
      </div>
    </div>
  );
}
