import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { formatCurrencyEgp } from '../../lib/formatters';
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

export function BookingDetailModal({
  booking,
  onClose,
}: {
  booking: BookingRecord | null;
  onClose: () => void;
}) {
  const discountSavedEgp = booking
    ? Math.max(0, booking.baseRateEgp - booking.finalRateEgp)
    : 0;

  return (
    <Modal
      open={Boolean(booking)}
      onClose={onClose}
      title={booking?.roomName ?? 'Booking details'}
      subtitle={
        booking
          ? `${booking.roomCategory} · ${booking.reference} · ${booking.branch}`
          : undefined
      }
    >
      {booking && (
        <div className="flex flex-col gap-5">
          <div className="p-3.5 rounded-token-lg bg-surface-subtle border border-token-subtle flex flex-col gap-3">
            <div className="flex justify-between gap-2 text-sm items-center">
              <span className="text-ink-secondary">Status</span>
              <Badge tone={STATUS_TONE[booking.status]}>
                {STATUS_LABEL[booking.status]}
              </Badge>
            </div>
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-ink-secondary">Schedule</span>
              <strong className="text-ink text-right tabular-nums">
                {booking.dateLabel} · {booking.timeRange}
              </strong>
            </div>
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-ink-secondary">Duration &amp; capacity</span>
              <span className="tabular-nums text-ink">
                {booking.durationHours}h · {booking.capacity} seats
              </span>
            </div>
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-ink-secondary">Standard rate</span>
              <span className="tabular-nums text-ink">
                {formatCurrencyEgp(booking.baseRateEgp)}
              </span>
            </div>
            {booking.tierDiscountPercent > 0 && (
              <div className="flex justify-between gap-2 text-sm">
                <span className="text-ink-secondary">Member tier discount</span>
                <span className="tabular-nums text-status-success-text font-semibold">
                  -{booking.tierDiscountPercent}%
                  {discountSavedEgp > 0 ? ` (-${formatCurrencyEgp(discountSavedEgp)})` : ''}
                </span>
              </div>
            )}
            <div className="border-t border-token-subtle pt-2 flex justify-between gap-2 text-base">
              <span className="font-semibold text-ink">Total</span>
              <strong className="tabular-nums text-ink">
                {formatCurrencyEgp(booking.finalRateEgp)}
              </strong>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-ink-muted mb-2">Room equipment</div>
            <div className="flex flex-wrap gap-1.5">
              {booking.amenities.map((a) => (
                <Badge key={a} tone="neutral">
                  {a}
                </Badge>
              ))}
            </div>
          </div>

          <p className="text-xs text-ink-secondary leading-relaxed">
            {booking.notes ??
              'To change a booking or apply points, ask the front desk.'}
          </p>

          <Button variant="secondary" fullWidth onClick={onClose}>
            Close
          </Button>
        </div>
      )}
    </Modal>
  );
}
