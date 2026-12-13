import { useState, type FormEvent } from 'react';
import { KrooLogo } from '../components/brand/BrandAssets';
import { IconMail } from '../components/icons/Icons';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';

export function AuthEmailScreen() {
  const { pendingOtpEmail, requestOtp, authLoading, authError, clearAuthError } =
    useAuth();
  const { navigate } = useLab();
  const [email, setEmail] = useState(pendingOtpEmail || 'nour.sample@kroo.test');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await requestOtp(email);
    if (ok) {
      navigate('auth-otp');
    }
  };

  return (
    <div className="min-h-[760px] bg-[#f4f1ed] flex items-center justify-center px-5 py-10">
      <Card variant="elevated" className="w-full max-w-[420px] p-7 sm:p-9">
        <div className="mb-7">
          <KrooLogo variant="primary" height={28} />
        </div>

        <h1 className="text-2xl font-bold text-[#141214] leading-tight">
          Welcome back
        </h1>
        <p className="text-sm text-[#534d4a] mt-1.5">
          Sign in to access your KROO membership.
        </p>

        <form onSubmit={(e) => void handleSubmit(e)} className="mt-6 flex flex-col gap-5">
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
      </Card>
    </div>
  );
}
