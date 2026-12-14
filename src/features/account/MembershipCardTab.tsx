import {
  KrooLogo,
  KrooPatternOverlay,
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
    <div className={vp.grid2}>
      <Card
        variant="charcoal"
        padding="lg"
        className="min-h-[240px] flex flex-col justify-between"
      >
        <KrooPatternOverlay variant="tile" opacity={0.14} />

        <div className="relative flex items-start justify-between gap-3">
          <KrooLogo variant="white" height={22} />
          <Badge tone="dark" className="shrink-0">
            {profile.tier.tierName}
          </Badge>
        </div>

        <div className="relative mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-bold text-on-dark truncate">
              {profile.fullName}
            </div>
            <div className="text-xs text-on-dark-muted mt-1 tabular-nums">
              {profile.memberId} · {profile.branchName}
            </div>
            <div className="text-xs text-on-dark-muted mt-0.5">
              {profile.tier.publicAreaDiscountPercent}% Public Area ·{' '}
              {profile.tier.roomsDiscountPercent}% Rooms
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full sm:w-auto shrink-0"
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
