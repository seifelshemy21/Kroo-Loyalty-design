import { QrCodeSvg } from '../../components/brand/BrandAssets';
import { IconQr } from '../../components/icons/Icons';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Link } from '../../lib/router';
import type { MemberProfileResponse } from '../../types/api';

export function QrQuickAccessCard({
  profile,
  onOpenQr,
}: {
  profile: MemberProfileResponse;
  onOpenQr: () => void;
}) {
  return (
    <Card variant="default" className="flex flex-col gap-3.5">
      <div className="flex items-center gap-3.5">
        <div className="p-1.5 rounded-token-md bg-surface-subtle border border-token-subtle shrink-0">
          <QrCodeSvg value={profile.qrCodeURL} size={68} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-ink">Membership QR</div>
          <div className="text-xs text-ink-muted mt-0.5 tabular-nums truncate">
            {profile.memberId} · {profile.branchName}
          </div>
          <Link
            to="/account?tab=card"
            className="inline-flex items-center min-h-[44px] sm:min-h-[32px] -my-1.5 text-xs font-semibold text-accent hover:underline mt-0.5"
          >
            View membership card
          </Link>
        </div>
      </div>

      <Button
        variant="primary"
        size="md"
        fullWidth
        leftIcon={<IconQr size={16} />}
        onClick={onOpenQr}
      >
        Show Membership QR
      </Button>
    </Card>
  );
}
