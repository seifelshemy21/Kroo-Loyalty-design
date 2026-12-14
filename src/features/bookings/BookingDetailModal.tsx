import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { formatCurrencyEgp } from '../../lib/formatters';
import type { BookingRecord } from '../../types/api';

const STATUS_TONE: Record<BookingRecord['status'], 'moss' | 'neutral' | 'umber'> = {
  confirmed: 'moss',
  completed: 'neutral',
  cancelled: 'umber',
};

export function BookingDetailModal({
  booking,
  onClose,
}: {
  booking: BookingRecord | null;
  onClose: () => void;
}) {
  return (
    <Modal
      open={Boolean(booking)}
      onClose={onClose}
      title={booking?.roomName ?? 'Booking details'}
      subtitle={booking ? `${booking.reference} · ${booking.branch}` : undefined}
    >
      {booking && (
        <div className="flex flex-col gap-5">
          <div className="p-3.5 rounded-[14px] bg-surface-subtle border border-token-subtle flex flex-col gap-3">
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-ink-secondary">Status</span>
              <Badge tone={STATUS_TONE[booking.status]}>{booking.status}</Badge>
            </div>
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-ink-secondary">Schedule</span>
              <strong className="text-ink text-right">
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
                <span className="tabular-nums text-[#35582a]">
                  -{booking.tierDiscountPercent}%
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

          <p className="text-xs text-ink-secondary">
            {booking.notes ??
              'To update a booking or apply Room Hours points, speak with staff at the branch front desk.'}
          </p>

          <Button variant="secondary" fullWidth onClick={onClose}>
            Close
          </Button>
        </div>
      )}
    </Modal>
  );
}
