import { GeometricThumb } from '../../components/brand/BrandAssets';
import { IconCalendar, IconMapPin } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useLab } from '../../context/labState';
import { formatCurrencyEgp } from '../../lib/formatters';
import { useViewportClasses } from '../../lib/responsive';
import type { BookingRecord } from '../../types/api';

const STATUS_TONE: Record<BookingRecord['status'], 'success' | 'neutral' | 'error'> = {
  confirmed: 'success',
  completed: 'neutral',
  cancelled: 'error',
};

const STATUS_LABEL: Record<BookingRecord['status'], string> = {
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export function BookingCard({
  booking,
  onSelect,
}: {
  booking: BookingRecord;
  onSelect: (bk: BookingRecord) => void;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const isCancelled = booking.status === 'cancelled';

  return (
    <Card
      variant="default"
      className={`flex flex-col justify-between gap-3 ${isCancelled ? 'opacity-90' : ''}`}
    >
      <div className="flex gap-3 items-start">
        <div className="w-[76px] h-[56px] sm:w-[88px] sm:h-[64px] shrink-0">
          <GeometricThumb
            variant={booking.roomCategory === 'Focus Room' ? 'focus' : 'room'}
            tone={booking.status === 'confirmed' ? 'accent' : 'neutral'}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div className="min-w-0">
              <h2 className="text-base font-bold text-ink leading-snug">
                {booking.roomName}
              </h2>
              <div className="text-xs text-ink-muted tabular-nums mt-0.5">
                {booking.roomCategory} · {booking.reference}
              </div>
            </div>
            <Badge tone={STATUS_TONE[booking.status]} className="shrink-0">
              {STATUS_LABEL[booking.status]}
            </Badge>
          </div>

          <div className="text-xs text-ink-secondary mt-2 flex items-center gap-1.5">
            <IconCalendar size={13} className="shrink-0 text-ink-muted" />
            <span className="tabular-nums">
              {booking.dateLabel} · {booking.timeRange} ({booking.durationHours}h)
            </span>
          </div>

          <div className="text-xs text-ink-muted mt-0.5 flex items-center gap-1.5">
            <IconMapPin size={13} className="shrink-0" />
            <span className="tabular-nums">
              {booking.branch} · {booking.capacity} seats
            </span>
          </div>
        </div>
      </div>

      <div className={`pt-3 border-t border-token-subtle ${vp.stackRow}`}>
        <div className="text-xs text-ink-secondary min-w-0">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <strong
              className={`tabular-nums text-sm ${
                isCancelled ? 'text-ink-muted line-through' : 'text-ink'
              }`}
            >
              {formatCurrencyEgp(booking.finalRateEgp)}
            </strong>
            {booking.tierDiscountPercent > 0 && booking.baseRateEgp > booking.finalRateEgp && (
              <span className="tabular-nums text-ink-muted line-through">
                {formatCurrencyEgp(booking.baseRateEgp)}
              </span>
            )}
          </div>
          {booking.tierDiscountPercent > 0 && (
            <div className="text-xs text-ink-muted mt-0.5 tabular-nums">
              {booking.tierDiscountPercent}% tier discount applied
            </div>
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
