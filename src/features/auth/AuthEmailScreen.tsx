import { useState, type FormEvent } from 'react';
import { KrooLogo, KrooPatternOverlay } from '../../components/brand/BrandAssets';
import { IconMail, IconShield } from '../../components/icons/Icons';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/authState';
import { useNavigate } from '../../lib/routerState';

export function AuthEmailScreen() {
  const { pendingOtpEmail, requestOtp, authLoading, authError, clearAuthError } =
    useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(pendingOtpEmail || 'nour.sample@kroo.test');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await requestOtp(email);
    if (ok) {
      navigate('/auth/otp');
    }
  };

  return (
    <main className="min-h-[calc(100vh-50px)] bg-canvas relative overflow-hidden flex items-center justify-center px-4 sm:px-6 py-10">
      <KrooPatternOverlay variant="open" opacity={0.08} />
      <Card variant="elevated" className="relative z-10 w-full max-w-[420px] p-6 sm:p-8">
        <div className="mb-7 flex items-center justify-between gap-3">
          <KrooLogo variant="primary" height={28} />
        </div>

        <h1 className="text-2xl font-bold text-ink leading-tight">
          Welcome back
        </h1>
        <p className="text-sm text-ink-secondary mt-1.5">
          Sign in to access your KROO membership.
        </p>

        <form onSubmit={(e) => void handleSubmit(e)} className="mt-6 flex flex-col gap-5" noValidate>
          <Input
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => {
              clearAuthError();
              setEmail(e.target.value);
            }}
            placeholder="Enter your email address"
            leftIcon={<IconMail size={16} />}
            error={authError ?? undefined}
            autoComplete="email"
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={authLoading}
          >
            Continue
          </Button>
        </form>

        <div className="mt-5 pt-4 border-t border-token-subtle flex flex-col items-center gap-2">
          <p className="text-xs text-ink-secondary">
            New to KROO?{' '}
            <button
              type="button"
              onClick={() => {
                clearAuthError();
                navigate('/auth/register');
              }}
              className="text-accent font-semibold min-h-[44px] sm:min-h-[36px] px-1 hover:underline"
            >
              Create an account
            </button>
          </p>
          <p className="flex items-center justify-center gap-1.5 text-xs text-ink-muted">
            <IconShield size={13} />
            <span>Your account is protected.</span>
          </p>
        </div>
      </Card>
    </main>
  );
}
