import { useMemo, useState } from 'react';
import { GeometricThumb } from '../components/brand/BrandAssets';
import { IconCalendar, IconMapPin, IconSearch } from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { FilterPills } from '../components/ui/SegmentedControl';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError, type BookingRecord } from '../types/api';
import { formatCurrencyEgp } from '../utils/formatters';
import { useViewportClasses } from '../utils/responsive';

type BookingFilter = 'all' | 'confirmed' | 'completed' | 'cancelled';

const STATUS_TONE: Record<BookingRecord['status'], 'moss' | 'neutral' | 'umber'> = {
  confirmed: 'moss',
  completed: 'neutral',
  cancelled: 'umber',
};

export function BookingsScreen() {
  const { sessionEmail, dataVersion } = useAuth();
  const { navigate, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const [filter, setFilter] = useState<BookingFilter>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<BookingRecord | null>(null);

  const { data: bookings, loading, error, reload } = useAsyncData(() => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    return krooApiService.getBookings(sessionEmail);
  }, [sessionEmail, dataVersion]);

  const filtered = useMemo(() => {
    if (!bookings) return [];
    const q = query.trim().toLowerCase();
    return bookings.filter((bk) => {
      if (filter !== 'all' && bk.status !== filter) return false;
      if (q) {
        const hay = `${bk.roomName} ${bk.roomCategory} ${bk.branch} ${bk.reference}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, filter, query]);

  return (
    <AppShell
      title="Bookings"
      subtitle="Room reservations linked to your KROO membership"
    >
      {loading && <SkeletonScreen rows={3} />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('auth-email')}
        />
      )}

      {!loading && !error && bookings && (
        <div className="flex flex-col gap-5">
          <Card variant="default" className="p-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <FilterPills
                value={filter}
                onChange={setFilter}
                options={[
                  { value: 'all', label: 'All', count: bookings.length },
                  {
                    value: 'confirmed',
                    label: 'Upcoming',
                    count: bookings.filter((b) => b.status === 'confirmed').length,
                  },
                  {
                    value: 'completed',
                    label: 'Completed',
                    count: bookings.filter((b) => b.status === 'completed').length,
                  },
                  {
                    value: 'cancelled',
                    label: 'Cancelled',
                    count: bookings.filter((b) => b.status === 'cancelled').length,
                  },
                ]}
              />

              <div className="min-w-[220px] flex-initial w-full sm:w-[260px]">
                <Input
                  placeholder="Search room or branch"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  leftIcon={<IconSearch size={15} />}
                />
              </div>
            </div>
          </Card>

          {filtered.length === 0 ? (
            <EmptyState
              title="No room bookings found"
              description={
                bookings.length === 0
                  ? 'You have no meeting or focus room bookings yet. Ask the front desk at any KROO branch to reserve a room.'
                  : 'Try clearing your search or switching the booking status filter.'
              }
              actionLabel={
                query || filter !== 'all' ? 'Reset filters' : 'View Membership Card'
              }
              onAction={() => {
                if (query || filter !== 'all') {
                  setQuery('');
                  setFilter('all');
                } else {
                  navigate('membership-card');
                }
              }}
              rotation={180}
            />
          ) : (
            <div className={vp.grid2}>
              {filtered.map((bk) => (
                <Card key={bk.id} variant="elevated" className="flex flex-col gap-3.5">
                  <div className="flex gap-3.5 items-start">
                    <div className="w-[92px] h-[68px] shrink-0">
                      <GeometricThumb
                        variant={bk.roomCategory === 'Focus Room' ? 'focus' : 'room'}
                        tone={bk.status === 'confirmed' ? 'terracotta' : 'mineral'}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h2 className="text-base font-bold text-[#141214]">
                          {bk.roomName}
                        </h2>
                        <Badge tone={STATUS_TONE[bk.status]}>{bk.status}</Badge>
                      </div>

                      <div className="text-xs text-[#534d4a] mt-1 flex items-center gap-1.5">
                        <IconCalendar size={13} />
                        <span>
                          {bk.dateLabel} · {bk.timeRange}
                        </span>
                      </div>

                      <div className="text-xs text-[#6f6864] mt-0.5 flex items-center gap-1.5">
                        <IconMapPin size={13} />
                        <span>
                          {bk.branch} · Up to {bk.capacity} people
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2.5 pt-3 border-t border-[#141214]/10">
                    <div className="text-xs text-[#534d4a]">
                      <strong className="tabular-nums text-[#141214] text-sm">
                        {formatCurrencyEgp(bk.finalRateEgp)}
                      </strong>
                      {bk.tierDiscountPercent > 0 && (
                        <span> · {bk.tierDiscountPercent}% tier discount</span>
                      )}
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelected(bk)}
                    >
                      View details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          <Modal
            open={Boolean(selected)}
            onClose={() => setSelected(null)}
            title={selected?.roomName ?? 'Booking details'}
            subtitle={selected ? `${selected.reference} · ${selected.branch}` : undefined}
          >
            {selected && (
              <div className="flex flex-col gap-5">
                <div className="p-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10 flex flex-col gap-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#534d4a]">Status</span>
                    <Badge tone={STATUS_TONE[selected.status]}>{selected.status}</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#534d4a]">Schedule</span>
                    <strong>
                      {selected.dateLabel} · {selected.timeRange}
                    </strong>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#534d4a]">Duration &amp; capacity</span>
                    <span className="tabular-nums">
                      {selected.durationHours}h · {selected.capacity} seats
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#534d4a]">Standard rate</span>
                    <span className="tabular-nums">
                      {formatCurrencyEgp(selected.baseRateEgp)}
                    </span>
                  </div>
                  {selected.tierDiscountPercent > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#534d4a]">Member tier discount</span>
                      <span className="tabular-nums text-[#35582a]">
                        -{selected.tierDiscountPercent}%
                      </span>
                    </div>
                  )}
                  <div className="border-t border-[#141214]/10 pt-2 flex justify-between text-base">
                    <span className="font-semibold">Total</span>
                    <strong className="tabular-nums">
                      {formatCurrencyEgp(selected.finalRateEgp)}
                    </strong>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-[#6f6864] mb-2">
                    Room equipment
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.amenities.map((a) => (
                      <Badge key={a} tone="neutral">
                        {a}
                      </Badge>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-[#534d4a]">
                  {selected.notes ??
                    'To modify a booking or apply Room Hours points, speak with staff at the branch front desk.'}
                </p>

                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => setSelected(null)}
                >
                  Close
                </Button>
              </div>
            )}
          </Modal>
        </div>
      )}
    </AppShell>
  );
}
