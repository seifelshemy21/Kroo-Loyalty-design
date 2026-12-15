import { useEffect, useRef, useState } from 'react';
import { GeometricThumb } from '../../components/brand/BrandAssets';
import { IconQr } from '../../components/icons/Icons';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { SkeletonBlock } from '../../components/ui/Skeleton';
import { useLab } from '../../context/labState';
import { formatDateTime } from '../../lib/formatters';
import { useViewportClasses } from '../../lib/responsive';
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
  onConfirmingChange,
  onConfirmed,
}: Omit<RedemptionFlowModalProps, 'perk'> & {
  perk: PointsPerkOption;
  onConfirmingChange: (busy: boolean) => void;
  onConfirmed: () => void;
}) {
  const { showToast, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const navigate = useNavigate();

  // Freeze initial perk & balance snapshot for the active modal session so
  // refreshing balances after confirmation does not overwrite or flash ineligible errors.
  const [snapshot] = useState(() => ({
    perk,
    points: currentPoints,
    drinks: currentDrinks,
    hours: currentHours,
  }));

  const activePerk = snapshot.perk;
  const [settled, setSettled] = useState<{
    perkCode: string;
    data: RedeemPointsResponse | null;
    error: string | null;
  }>({ perkCode: '', data: null, error: null });

  const submittingRef = useRef(false);
  const [confirming, setConfirming] = useState(false);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<RedeemPointsResponse | null>(null);

  useEffect(() => {
    if (!activePerk.eligible || confirmed) return;
    let cancelled = false;
    onPreview(activePerk.perk)
      .then((res) => {
        if (!cancelled) {
          setSettled({ perkCode: activePerk.perk, data: res, error: null });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const msg =
            err instanceof KrooApiError
              ? err.error
              : 'Could not calculate redemption preview right now.';
          setSettled({ perkCode: activePerk.perk, data: null, error: msg });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activePerk.eligible, activePerk.perk, confirmed, onPreview]);

  const previewLoading =
    activePerk.eligible && !confirmed && settled.perkCode !== activePerk.perk;
  const previewData = previewLoading ? null : settled.data;
  const previewError = previewLoading ? null : settled.error;

  const handleConfirm = async () => {
    if (submittingRef.current || confirmed) return;
    submittingRef.current = true;
    setConfirming(true);
    onConfirmingChange(true);
    setConfirmError(null);
    try {
      const res = await onConfirm(activePerk.perk);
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
      submittingRef.current = false;
      setConfirming(false);
      onConfirmingChange(false);
    }
  };

  const thumbVariant =
    activePerk.perk === 'All Drinks'
      ? 'drinks'
      : activePerk.perk === 'Free Hours'
        ? 'hours'
        : activePerk.perk === 'Public Area'
          ? 'public'
          : 'room';

  const nextActionNote =
    confirmed?.perk === 'All Drinks'
      ? 'Your free drink credits are now in your account balance for café counter purchases.'
      : confirmed?.perk === 'Free Hours'
        ? 'Your free hours are now in your account balance for public area access.'
        : null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3.5 items-center p-3.5 rounded-token-lg bg-surface-subtle border border-token-subtle">
        <div className="w-20 h-14 shrink-0">
          <GeometricThumb
            variant={thumbVariant}
            tone={activePerk.redeemChannel === 'in_app' ? 'accent' : 'neutral'}
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-ink">{activePerk.title}</span>
            <Badge tone={activePerk.redeemChannel === 'in_app' ? 'accent' : 'info'}>
              {activePerk.redeemChannel === 'in_app' ? 'Instant credit' : 'Front desk'}
            </Badge>
          </div>
          <div className="text-xs text-ink-secondary mt-0.5">{activePerk.description}</div>
        </div>
      </div>

      {!activePerk.eligible && !confirmed && (
        <div className="flex flex-col gap-3">
          <AlertBanner tone="error">
            {activePerk.ineligibleReason ??
              'You do not have enough points for this reward yet.'}
          </AlertBanner>
          <Button variant="secondary" fullWidth onClick={onClose}>
            Close
          </Button>
        </div>
      )}

      {previewLoading && (
        <div className="flex flex-col gap-2.5 p-4 rounded-token-lg bg-surface-subtle border border-token-subtle">
          <SkeletonBlock width="50%" height={14} />
          <SkeletonBlock width="100%" height={20} />
          <SkeletonBlock width="80%" height={16} />
        </div>
      )}

      {activePerk.eligible && previewError && !confirmed && (
        <div className="flex flex-col gap-3">
          <AlertBanner tone="error">{previewError}</AlertBanner>
          <Button variant="secondary" fullWidth onClick={onClose}>
            Close
          </Button>
        </div>
      )}

      {activePerk.eligible && !previewLoading && previewData && !confirmed && (
        <div className="flex flex-col gap-4">
          <div className="p-4 rounded-token-lg bg-surface-subtle border border-token-subtle flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-ink-secondary">Reward</span>
              <strong className="text-ink text-right">{previewData.valueLabel}</strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-ink-secondary">Redemption method</span>
              <span className="text-ink font-semibold text-right">
                {activePerk.redeemChannel === 'in_app'
                  ? 'Instant in-app credit'
                  : 'Front desk via Membership QR'}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-ink-secondary">Points to spend</span>
              <strong className="text-accent tabular-nums">
                -{previewData.pointsSpent} pts
              </strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-ink-secondary">Remaining balance</span>
              <strong className="text-ink tabular-nums">
                {snapshot.points} → {previewData.pointsLeft} pts
              </strong>
            </div>

            {activePerk.perk === 'All Drinks' && (
              <div className="flex justify-between gap-2 pt-2 border-t border-token-subtle">
                <span className="text-ink-secondary">Free drinks credit</span>
                <strong className="text-status-success-text tabular-nums">
                  {snapshot.drinks} → {previewData.freeDrinksCredit}
                </strong>
              </div>
            )}

            {activePerk.perk === 'Free Hours' && (
              <div className="flex justify-between gap-2 pt-2 border-t border-token-subtle">
                <span className="text-ink-secondary">Free hours credit</span>
                <strong className="text-status-success-text tabular-nums">
                  {snapshot.hours}h → {previewData.freeHoursCredit}h
                </strong>
              </div>
            )}
          </div>

          {activePerk.redeemChannel === 'front_desk' && (
            <AlertBanner tone="info" icon={null}>
              <strong>Front-desk check-in required:</strong>{' '}
              {activePerk.deskInstruction ??
                'Present your Membership Card QR at the branch front desk so staff can link this discount to your active visit.'}
            </AlertBanner>
          )}

          {confirmError && <AlertBanner tone="error">{confirmError}</AlertBanner>}

          <div
            className={`flex gap-2.5 pt-1 ${
              vp.isMobile ? 'flex-col-reverse' : 'flex-col-reverse sm:flex-row'
            }`}
          >
            <Button variant="secondary" fullWidth onClick={onClose} disabled={confirming}>
              Cancel
            </Button>
            {activePerk.redeemChannel === 'in_app' ? (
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
          <AlertBanner tone="success" title={`${confirmed.valueLabel} added`}>
            <div className="text-xs text-ink-secondary tabular-nums">
              New balance: {confirmed.pointsLeft} pts · Transaction {confirmed.transactionId}
            </div>
            {confirmed.redeemedAt && (
              <div className="text-xs text-ink-muted mt-0.5">
                {formatDateTime(confirmed.redeemedAt)}
              </div>
            )}
            {nextActionNote && (
              <p className="text-xs text-ink-secondary mt-2">{nextActionNote}</p>
            )}
          </AlertBanner>

          <div
            className={`flex gap-2.5 ${
              vp.isMobile ? 'flex-col' : 'flex-col sm:flex-row'
            }`}
          >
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
  const [isConfirming, setIsConfirming] = useState(false);
  const isConfirmed = Boolean(perk && confirmedPerkKey === perk.perk);

  const handleClose = () => {
    if (isConfirming) return;
    setConfirmedPerkKey(null);
    onClose();
  };

  return (
    <Modal
      open={Boolean(perk)}
      onClose={handleClose}
      preventClose={isConfirming}
      title={isConfirmed ? 'Redemption confirmed' : perk?.title ?? 'Reward preview'}
      subtitle={
        isConfirmed
          ? 'Balance updated.'
          : perk?.redeemChannel === 'front_desk'
            ? 'Front-desk reward preview'
            : 'Preview before confirming'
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
          onConfirmingChange={setIsConfirming}
          onConfirmed={() => setConfirmedPerkKey(perk.perk)}
        />
      )}
    </Modal>
  );
}
