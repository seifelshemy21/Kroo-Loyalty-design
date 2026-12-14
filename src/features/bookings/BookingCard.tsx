import { GeometricThumb } from '../../components/brand/BrandAssets';
import { IconCalendar, IconMapPin } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { formatCurrencyEgp } from '../../lib/formatters';
import type { BookingRecord } from '../../types/api';

const STATUS_TONE: Record<BookingRecord['status'], 'success' | 'neutral' | 'error'> = {
  confirmed: 'success',
  completed: 'neutral',
  cancelled: 'error',
};

export function BookingCard({
  booking,
  onSelect,
}: {
  booking: BookingRecord;
  onSelect: (bk: BookingRecord) => void;
}) {
  return (
    <Card variant="default" className="flex flex-col justify-between gap-3.5">
      <div className="flex gap-3.5 items-start">
        <div className="w-[88px] h-[64px] shrink-0">
          <GeometricThumb
            variant={booking.roomCategory === 'Focus Room' ? 'focus' : 'room'}
            tone={booking.status === 'confirmed' ? 'accent' : 'neutral'}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="text-base font-bold text-ink">{booking.roomName}</h2>
            <Badge tone={STATUS_TONE[booking.status]}>{booking.status}</Badge>
          </div>

          <div className="text-xs text-ink-secondary mt-1 flex items-center gap-1.5">
            <IconCalendar size={13} className="shrink-0" />
            <span>
              {booking.dateLabel} · {booking.timeRange}
            </span>
          </div>

          <div className="text-xs text-ink-muted mt-0.5 flex items-center gap-1.5">
            <IconMapPin size={13} className="shrink-0" />
            <span>
              {booking.branch} · {booking.capacity} seats
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-3 border-t border-token-subtle">
        <div className="text-xs text-ink-secondary">
          <strong className="tabular-nums text-ink text-sm">
            {formatCurrencyEgp(booking.finalRateEgp)}
          </strong>
          {booking.tierDiscountPercent > 0 && (
            <span> · {booking.tierDiscountPercent}% tier discount</span>
          )}
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="w-full sm:w-auto shrink-0"
          onClick={() => onSelect(booking)}
        >
          View details
        </Button>
      </div>
    </Card>
  );
}
