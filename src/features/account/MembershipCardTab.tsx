import { useState } from 'react';
import {
  KrooLogo,
  KrooPatternOverlay,
  QrCodeSvg,
} from '../../components/brand/BrandAssets';
import { IconCheck, IconCopy, IconQr } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useLab } from '../../context/labState';
import { useViewportClasses } from '../../lib/responsive';
import type { MemberProfileResponse } from '../../types/api';

export function MembershipCardTab({
  profile,
  onOpenFullQr,
}: {
  profile: MemberProfileResponse;
  onOpenFullQr: () => void;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(profile.memberId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={vp.grid2}>
      <Card
        variant="charcoal"
        className="p-5 sm:p-6 min-h-[240px] flex flex-col justify-between"
      >
        <KrooPatternOverlay
          variant="open"
          opacity={0.14}
          style={{ transform: 'scale(1.25)' }}
        />

        <div className="relative flex items-start justify-between gap-3">
          <KrooLogo variant="white" height={22} />
          <Badge tone="dark" className="border border-white/20 shrink-0">
            {profile.tier.tierName}
          </Badge>
        </div>

        <div className="relative mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-bold text-on-dark truncate">
              {profile.fullName}
            </div>
            <div className="text-xs text-[#d6d0ca] mt-1 tabular-nums">
              {profile.memberId} · {profile.branchName}
            </div>
            <div className="text-xs text-[#d6d0ca] mt-0.5">
              {profile.tier.publicAreaDiscountPercent}% Public Area ·{' '}
              {profile.tier.roomsDiscountPercent}% Rooms
            </div>
          </div>

          <div className="p-2.5 rounded-[14px] bg-white self-center sm:self-end shrink-0 shadow-token-sm">
            <QrCodeSvg value={profile.qrCodeURL} size={112} />
          </div>
        </div>
      </Card>

      <Card variant="default" className="p-4 sm:p-5 flex flex-col gap-4">
        <div>
          <h2 className="text-base font-bold text-ink">Front-Desk Check-In Pass</h2>
          <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
            Show this QR code when entering any KROO branch or when redeeming Public Area and Room Hours discounts at the front desk.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <Button
            variant="primary"
            fullWidth
            leftIcon={<IconQr size={16} />}
            onClick={onOpenFullQr}
          >
            Open Full-Screen QR
          </Button>
          <Button
            variant="secondary"
            fullWidth
            leftIcon={copied ? <IconCheck size={15} /> : <IconCopy size={15} />}
            onClick={handleCopy}
          >
            {copied ? 'Copied ID' : 'Copy Member ID'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
