import { useState } from 'react';
import { useLab } from '../../context/labState';
import { IconCheck, IconCopy } from '../icons/Icons';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { KrooLogo, KrooPatternOverlay, KrooSymbol, QrCodeSvg } from './BrandAssets';

export function FullQrModal({
  open,
  onClose,
  qrCodeURL,
  fullName,
  memberId,
  branchName,
}: {
  open: boolean;
  onClose: () => void;
  qrCodeURL: string;
  fullName: string;
  memberId: string;
  branchName: string;
}) {
  const { showToast } = useLab();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(memberId);
        setCopied(true);
        showToast('Member ID copied', 'info');
        window.setTimeout(() => setCopied(false), 2000);
      } else {
        showToast(`Member ID: ${memberId}`, 'info');
      }
    } catch {
      showToast(`Member ID: ${memberId}`, 'info');
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Membership QR"
      subtitle="Present at the KROO front desk for check-ins and desk rewards"
      maxWidth={420}
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="w-full rounded-token-lg bg-surface-dark text-on-dark px-4 py-3 relative overflow-hidden flex items-center justify-between gap-2">
          <KrooPatternOverlay variant="tile" opacity={0.14} />
          <KrooLogo variant="white" height={18} className="relative" />
          <KrooSymbol variant="white" size={18} className="relative" />
        </div>

        <div className="p-3.5 sm:p-4 rounded-token-xl bg-surface border border-token-default shadow-token-sm max-w-full">
          <QrCodeSvg value={qrCodeURL} size={196} />
        </div>

        <div>
          <div className="text-base font-bold text-ink">{fullName}</div>
          <div className="text-xs text-ink-muted mt-0.5 tabular-nums">
            {memberId} · {branchName}
          </div>
        </div>

        <div className="w-full flex flex-col sm:flex-row gap-2.5 pt-1">
          <Button
            variant="secondary"
            fullWidth
            leftIcon={copied ? <IconCheck size={15} /> : <IconCopy size={15} />}
            onClick={() => void handleCopy()}
          >
            {copied ? 'Member ID copied' : 'Copy Member ID'}
          </Button>
          <Button variant="primary" fullWidth onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </Modal>
  );
}
