import { useState } from 'react';
import { IconCheck, IconCopy } from '../icons/Icons';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { QrCodeSvg } from './BrandAssets';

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
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(memberId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Membership Check-In QR"
      subtitle="Present at the KROO front desk for check-ins and desk rewards"
      maxWidth={420}
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="p-4 rounded-[20px] bg-surface border border-token-default shadow-token-sm">
          <QrCodeSvg value={qrCodeURL} size={220} />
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
            onClick={handleCopy}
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
