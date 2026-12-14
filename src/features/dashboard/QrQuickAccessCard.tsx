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
    <Card variant="elevated" className="flex flex-col items-center text-center gap-3">
      <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
        Front-Desk Check-In
      </div>

      <div className="p-2.5 rounded-[14px] bg-surface-subtle border border-token-subtle">
        <QrCodeSvg value={profile.qrCodeURL} size={118} />
      </div>

      <div>
        <div className="text-sm font-bold text-ink tabular-nums">{profile.memberId}</div>
        <div className="text-xs text-ink-muted mt-0.5">{profile.branchName} branch</div>
      </div>

      <div className="w-full flex flex-col gap-2 pt-1">
        <Button
          variant="primary"
          size="md"
          fullWidth
          leftIcon={<IconQr size={16} />}
          onClick={onOpenQr}
        >
          Show Check-In QR
        </Button>
        <Link
          to="/account?tab=card"
          className="inline-flex items-center justify-center min-h-[38px] text-xs font-semibold text-accent hover:underline"
        >
          Open Membership Card
        </Link>
      </div>
    </Card>
  );
}
