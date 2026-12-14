import { useEffect, useState } from 'react';
import { GeometricThumb } from '../../components/brand/BrandAssets';
import { IconAlert, IconCheck, IconQr } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { SkeletonBlock } from '../../components/ui/Skeleton';
import { useLab } from '../../context/labState';
import { formatDateTime } from '../../lib/formatters';
import { useNavigate } from '../../lib/routerState';
import { KrooApiError, type PointsPerkOption, type RedeemPointsResponse } from '../../types/api';

interface RedemptionFlowModalProps {
  perk: PointsPerkOption | null;
  currentPoints: number;
  currentDrinks: number;
  currentHours: number;
  onClose: () => void;
  onPreview: (perk: PointsPerkOption['perk']) => Promise<RedeemPointsResponse>;
  onConfirm: (perk: PointsPerkOption['perk']) => Promise<RedeemPointsResponse>;
  onViewHistory: () => void;
}

function RedemptionFlowContent({
  perk,
  currentPoints,
  currentDrinks,
  currentHours,
  onClose,
  onPreview,
  onConfirm,
  onViewHistory,
  onConfirmed,
}: Omit<RedemptionFlowModalProps, 'perk'> & {
  perk: PointsPerkOption;
  onConfirmed: () => void;
}) {
  const { showToast } = useLab();
  const navigate = useNavigate();

  const [settled, setSettled] = useState<{
    perkCode: string;
    data: RedeemPointsResponse | null;
    error: string | null;
  }>({ perkCode: '', data: null, error: null });

  const [confirming, setConfirming] = useState(false);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<RedeemPointsResponse | null>(null);

  useEffect(() => {
    if (!perk.eligible) return;
    let cancelled = false;
    onPreview(perk.perk)
      .then((res) => {
        if (!cancelled) {
          setSettled({ perkCode: perk.perk, data: res, error: null });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const msg =
            err instanceof KrooApiError
              ? err.error
              : 'Could not calculate redemption preview right now.';
          setSettled({ perkCode: perk.perk, data: null, error: msg });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [onPreview, perk.eligible, perk.perk]);

  const previewLoading = perk.eligible && settled.perkCode !== perk.perk;
  const previewData = previewLoading ? null : settled.data;
  const previewError = previewLoading ? null : settled.error;

  const handleConfirm = async () => {
    setConfirming(true);
    setConfirmError(null);
    try {
      const res = await onConfirm(perk.perk);
      setConfirmed(res);
      onConfirmed();
      showToast(`Redeemed ${res.pointsSpent} pts for ${res.valueLabel}`);
    } catch (err) {
      const msg =
        err instanceof KrooApiError
          ? err.error
          : 'Could not complete this redemption. Try again.';
      setConfirmError(msg);
      showToast(msg, 'error');
    } finally {
      setConfirming(false);
    }
  };

  const thumbVariant =
    perk.perk === 'All Drinks'
      ? 'drinks'
      : perk.perk === 'Free Hours'
        ? 'hours'
        : perk.perk === 'Public Area'
          ? 'public'
          : 'room';

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3.5 items-center p-3.5 rounded-[14px] bg-surface-subtle border border-token-subtle">
        <div className="w-20 h-14 shrink-0">
          <GeometricThumb
            variant={thumbVariant}
            tone={perk.redeemChannel === 'in_app' ? 'terracotta' : 'mineral'}
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-ink">{perk.title}</span>
            <Badge tone={perk.redeemChannel === 'in_app' ? 'moss' : 'mineral'}>
              {perk.redeemChannel === 'in_app' ? 'Instant credit' : 'Front desk'}
            </Badge>
          </div>
          <div className="text-xs text-ink-secondary mt-0.5">{perk.description}</div>
        </div>
      </div>

      {!perk.eligible && (
        <div className="p-4 rounded-[14px] bg-[#f9ebe9] border border-[#a52517]/30 text-sm text-accent">
          {perk.ineligibleReason ?? 'You do not have enough points for this reward yet.'}
        </div>
      )}

      {previewLoading && (
        <div className="flex flex-col gap-2.5 p-4 rounded-[14px] bg-surface-subtle border border-token-subtle">
          <SkeletonBlock width="50%" height={14} />
          <SkeletonBlock width="100%" height={20} />
          <SkeletonBlock width="80%" height={16} />
        </div>
      )}

      {perk.eligible && previewError && (
        <div
          role="alert"
          className="p-4 rounded-[14px] bg-[#f9ebe9] border border-[#a52517]/30 text-xs font-semibold text-accent flex items-start gap-2"
        >
          <IconAlert size={16} className="shrink-0 mt-0.5" />
          <span>{previewError}</span>
        </div>
      )}

      {perk.eligible && !previewLoading && previewData && !confirmed && (
        <div className="flex flex-col gap-4">
          <div className="p-4 rounded-[14px] bg-surface-subtle border border-token-subtle flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-ink-secondary">Reward value</span>
              <strong className="text-ink">{previewData.valueLabel}</strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-ink-secondary">Points to spend (max 10)</span>
              <strong className="text-accent tabular-nums">
                -{previewData.pointsSpent} pts
              </strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-ink-secondary">Remaining points balance</span>
              <strong className="text-ink tabular-nums">
                {currentPoints} → {previewData.pointsLeft} pts
              </strong>
            </div>

            {perk.perk === 'All Drinks' && (
              <div className="flex justify-between gap-2 pt-2 border-t border-token-subtle">
                <span className="text-ink-secondary">Free drinks credit</span>
                <strong className="text-[#35582a] tabular-nums">
                  {currentDrinks} → {previewData.freeDrinksCredit}
                </strong>
              </div>
            )}

            {perk.perk === 'Free Hours' && (
              <div className="flex justify-between gap-2 pt-2 border-t border-token-subtle">
                <span className="text-ink-secondary">Free hours credit</span>
                <strong className="text-[#35582a] tabular-nums">
                  {currentHours}h → {previewData.freeHoursCredit}h
                </strong>
              </div>
            )}
          </div>

          {perk.redeemChannel === 'front_desk' && (
            <div className="p-3.5 rounded-[14px] bg-[#ebf1f6] border border-[#26547c]/25 text-xs text-[#1c4263]">
              <strong>Front-desk check-in required:</strong>{' '}
              {perk.deskInstruction ??
                'Present your Membership Card QR at the branch front desk so staff can link this discount to your active visit.'}
            </div>
          )}

          {confirmError && (
            <div
              role="alert"
              className="p-3.5 rounded-[12px] bg-[#f9ebe9] border border-[#a52517]/30 text-xs font-semibold text-accent flex items-start gap-2"
            >
              <IconAlert size={16} className="shrink-0 mt-0.5" />
              <span>{confirmError}</span>
            </div>
          )}

          <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
            <Button variant="secondary" fullWidth onClick={onClose} disabled={confirming}>
              Cancel
            </Button>
            {perk.redeemChannel === 'in_app' ? (
              <Button
                variant="primary"
                fullWidth
                loading={confirming}
                onClick={() => void handleConfirm()}
              >
                Confirm redemption
              </Button>
            ) : (
              <Button
                variant="dark"
                fullWidth
                leftIcon={<IconQr size={15} />}
                onClick={() => {
                  onClose();
                  navigate('/account?tab=card');
                }}
              >
                Open Membership QR
              </Button>
            )}
          </div>
        </div>
      )}

      {confirmed && (
        <div className="flex flex-col gap-4">
          <div className="p-4 rounded-[14px] bg-[#eef4ec] border border-[#7ea172]/35 flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-[#35582a] text-white inline-flex items-center justify-center shrink-0">
              <IconCheck size={16} />
            </span>
            <div className="min-w-0 text-sm">
              <div className="font-bold text-ink">{confirmed.valueLabel} added</div>
              <div className="text-xs text-ink-secondary mt-0.5 tabular-nums">
                New balance: {confirmed.pointsLeft} pts · Transaction {confirmed.transactionId}
              </div>
              {confirmed.redeemedAt && (
                <div className="text-xs text-ink-muted mt-0.5">
                  {formatDateTime(confirmed.redeemedAt)}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <Button
              variant="secondary"
              fullWidth
              onClick={() => {
                onClose();
                onViewHistory();
              }}
            >
              View points history
            </Button>
            <Button variant="primary" fullWidth onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export function RedemptionFlowModal({
  perk,
  currentPoints,
  currentDrinks,
  currentHours,
  onClose,
  onPreview,
  onConfirm,
  onViewHistory,
}: RedemptionFlowModalProps) {
  const [confirmedPerkKey, setConfirmedPerkKey] = useState<string | null>(null);
  const isConfirmed = Boolean(perk && confirmedPerkKey === perk.perk);

  const handleClose = () => {
    setConfirmedPerkKey(null);
    onClose();
  };

  return (
    <Modal
      open={Boolean(perk)}
      onClose={handleClose}
      title={isConfirmed ? 'Redemption confirmed' : perk?.title ?? 'Reward preview'}
      subtitle={
        isConfirmed
          ? 'Your member balance and points history have been updated.'
          : perk?.redeemChannel === 'front_desk'
            ? 'Front-desk visit reward · Preview only'
            : 'Review points impact before confirming'
      }
      maxWidth={500}
    >
      {perk && (
        <RedemptionFlowContent
          key={perk.perk}
          perk={perk}
          currentPoints={currentPoints}
          currentDrinks={currentDrinks}
          currentHours={currentHours}
          onClose={handleClose}
          onPreview={onPreview}
          onConfirm={onConfirm}
          onViewHistory={onViewHistory}
          onConfirmed={() => setConfirmedPerkKey(perk.perk)}
        />
      )}
    </Modal>
  );
}
