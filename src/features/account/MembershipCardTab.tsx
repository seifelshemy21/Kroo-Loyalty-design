import {
  KrooLogo,
  KrooPatternOverlay,
  QrCodeSvg,
} from '../../components/brand/BrandAssets';
import { IconQr } from '../../components/icons/Icons';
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

  return (
    <div className="max-w-[540px]">
      <Card
        variant="charcoal"
        padding="lg"
        className="min-h-[240px] flex flex-col justify-between gap-5"
      >
        <KrooPatternOverlay variant="tile" opacity={0.14} />

        <div className="relative flex items-start justify-between gap-3">
          <KrooLogo variant="white" height={22} />
          <Badge tone="dark" className="shrink-0">
            {profile.tier.tierName}
          </Badge>
        </div>

        <div className="relative flex items-center justify-between gap-3 sm:gap-4">
          <div className="min-w-0 flex-1">
            <div className="text-lg sm:text-xl font-bold text-on-dark truncate">
              {profile.fullName}
            </div>
            <div className="text-xs text-on-dark-muted mt-1 tabular-nums truncate">
              {profile.memberId} · {profile.branchName}
            </div>
          </div>

          <div
            className={`p-1.5 sm:p-2 rounded-token-md bg-surface border border-token-default shadow-token-sm shrink-0 ${vp.isMobile ? 'w-[84px]' : 'w-[84px] sm:w-[96px]'
              }`}
          >
            <QrCodeSvg value={profile.qrCodeURL} size={96} />
          </div>
        </div>

        <div className="relative">
          <Button
            variant="primary"
            size="md"
            fullWidth
            leftIcon={<IconQr size={16} />}
            onClick={onOpenFullQr}
          >
            Open Full-Screen QR
          </Button>
        </div>
      </Card>
    </div>
  );
}
