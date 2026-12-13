import { useState } from 'react';
import { GeometricThumb } from '../components/brand/BrandAssets';
import { IconArrowLeft, IconCheck } from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError, type RedeemPointsResponse } from '../types/api';

export function RedeemPreviewScreen() {
  const { sessionEmail, dataVersion, bumpDataVersion } = useAuth();
  const { selectedPerk, navigate, showToast } = useLab();

  const [submitting, setSubmitting] = useState(false);
  const [confirmError, setConfirmError] = useState<unknown>(null);
  const [receipt, setReceipt] = useState<RedeemPointsResponse | null>(null);

  const activePerk =
    selectedPerk === 'Free Hours' ? 'Free Hours' : 'All Drinks';

  const { data: preview, loading, error, reload } = useAsyncData(async () => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    const [previewRes, profile] = await Promise.all([
      krooApiService.redeemPoints({
        email: sessionEmail,
        perk: activePerk,
        preview: true,
      }),
      krooApiService.getMemberProfile(sessionEmail),
    ]);
    return { previewRes, profile };
  }, [sessionEmail, activePerk, dataVersion]);

  const handleConfirm = async () => {
    if (!sessionEmail) return;
    setSubmitting(true);
    setConfirmError(null);
    try {
      const res = await krooApiService.redeemPoints({
        email: sessionEmail,
        perk: activePerk,
        preview: false,
      });
      setReceipt(res);
      bumpDataVersion();
      showToast(`Redeemed ${res.pointsSpent} points for ${res.valueLabel}`);
    } catch (err) {
      setConfirmError(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell
      title={receipt ? 'Redemption Confirmed' : 'Redemption Preview'}
      subtitle="Review the exact points cost and updated balance before confirming"
    >
      <div className="max-w-[620px] mx-auto flex flex-col gap-5">
        <div>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<IconArrowLeft size={16} />}
            onClick={() => navigate('rewards')}
          >
            Back to Rewards
          </Button>
        </div>

        {loading && !receipt && <SkeletonScreen rows={2} />}

        {!loading && Boolean(error) && !receipt && (
          <ErrorState
            error={error}
            onRetry={reload}
            onSignIn={() => navigate('auth-email')}
          />
        )}

        {receipt && (
          <Card variant="elevated" className="py-7 px-6">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-[52px] h-[52px] rounded-full bg-[#eef4ec] text-[#35582a] inline-flex items-center justify-center">
                <IconCheck size={24} />
              </div>

              <Badge tone="moss">Completed · {receipt.transactionId}</Badge>

              <h2 className="text-2xl font-bold text-[#141214]">
                {receipt.valueLabel} added
              </h2>

              <p className="text-sm text-[#534d4a]">
                {receipt.pointsSpent} points spent. Your member credits and points balance are updated.
              </p>
            </div>

            <div className="mt-5 p-4 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10 flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#534d4a]">Points spent</span>
                <strong className="tabular-nums text-[#a52517]">
                  -{receipt.pointsSpent} pts
                </strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#534d4a]">Remaining points</span>
                <strong className="tabular-nums">{receipt.pointsLeft} pts</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#534d4a]">Updated free drinks credit</span>
                <strong className="tabular-nums">{receipt.freeDrinksCredit}</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#534d4a]">Updated free hours credit</span>
                <strong className="tabular-nums">{receipt.freeHoursCredit}h</strong>
              </div>
            </div>

            <div className="flex gap-2.5 mt-5 flex-wrap">
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => navigate('points-history')}
              >
                View points history
              </Button>
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => navigate('overview')}
              >
                Back to overview
              </Button>
            </div>
          </Card>
        )}

        {!loading && !error && preview && !receipt && (
          <Card variant="elevated" className="py-[26px] px-6">
            <div className="flex gap-4 items-center flex-wrap">
              <div className="w-[112px] h-20 shrink-0">
                <GeometricThumb
                  variant={activePerk === 'All Drinks' ? 'drinks' : 'hours'}
                  tone={activePerk === 'All Drinks' ? 'terracotta' : 'mineral'}
                />
              </div>
              <div>
                <Badge tone="terracotta">Preview · No points spent yet</Badge>
                <h2 className="text-xl font-bold text-[#141214] mt-2">
                  {activePerk === 'All Drinks' ? 'Free drinks credit' : 'Free hours credit'}
                </h2>
                <p className="text-sm text-[#534d4a] mt-1">
                  Adds <strong>{preview.previewRes.valueLabel}</strong> to your account immediately.
                </p>
              </div>
            </div>

            <div className="mt-5 p-4 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10 flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#534d4a]">Current balance</span>
                <strong className="tabular-nums">{preview.profile.points} points</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#534d4a]">Points to spend</span>
                <strong className="tabular-nums text-[#a52517]">
                  -{preview.previewRes.pointsSpent} points
                </strong>
              </div>
              <div className="border-t border-[#141214]/10 pt-2.5 flex justify-between text-base">
                <span className="font-semibold">Remaining balance</span>
                <strong className="tabular-nums">{preview.previewRes.pointsLeft} points</strong>
              </div>
              <div className="flex justify-between text-xs text-[#6f6864]">
                <span>
                  {activePerk === 'All Drinks'
                    ? 'New free drinks credit'
                    : 'New free hours credit'}
                </span>
                <span className="tabular-nums font-bold text-[#141214]">
                  {activePerk === 'All Drinks'
                    ? preview.previewRes.freeDrinksCredit
                    : `${preview.previewRes.freeHoursCredit}h`}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#6f6864] mt-3.5">
              Spending points never lowers your membership tier. Credits can be used at any KROO branch front desk.
            </p>

            {Boolean(confirmError) && (
              <div className="mt-4">
                <ErrorState error={confirmError} onRetry={() => setConfirmError(null)} />
              </div>
            )}

            <div className="flex flex-col gap-2.5 mt-5">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                loading={submitting}
                onClick={() => void handleConfirm()}
              >
                Confirm redemption
              </Button>
              <Button
                variant="ghost"
                fullWidth
                disabled={submitting}
                onClick={() => navigate('rewards')}
              >
                Cancel
              </Button>
            </div>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
