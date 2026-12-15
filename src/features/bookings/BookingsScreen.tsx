import { useId, useMemo, useState } from 'react';
import { IconSearch } from '../../components/icons/Icons';
import { AppShell } from '../../components/layout/AppShell';
import { Input } from '../../components/ui/Input';
import { SegmentedControl, TabPanel } from '../../components/ui/SegmentedControl';
import { BookingsSkeleton } from '../../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../../components/ui/StateViews';
import { useLab } from '../../context/labState';
import { useBookingsData } from '../../hooks/useBookingsData';
import { useViewportClasses } from '../../lib/responsive';
import { useNavigate, useSearchParams } from '../../lib/routerState';
import type { BookingRecord } from '../../types/api';
import { BookingCard } from './BookingCard';
import { BookingDetailModal } from './BookingDetailModal';

type BookingsTab = 'upcoming' | 'previous';

function BookingsContent({
  bookings,
  explicitTab,
  onTabChange,
}: {
  bookings: BookingRecord[];
  explicitTab: BookingsTab | null;
  onTabChange: (next: BookingsTab) => void;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const navigate = useNavigate();
  const idPrefix = useId();

  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<BookingRecord | null>(null);

  const upcomingAll = useMemo(
    () => bookings.filter((b) => b.status === 'confirmed'),
    [bookings],
  );
  const previousAll = useMemo(
    () => bookings.filter((b) => b.status !== 'confirmed'),
    [bookings],
  );

  // Smart default: pick Previous if there are no upcoming bookings but previous ones exist
  const activeTab: BookingsTab =
    explicitTab ?? (upcomingAll.length > 0 ? 'upcoming' : previousAll.length > 0 ? 'previous' : 'upcoming');

  const q = query.trim().toLowerCase();
  const filterByQuery = (list: BookingRecord[]) => {
    if (!q) return list;
    return list.filter((bk) =>
      `${bk.roomName} ${bk.roomCategory} ${bk.branch} ${bk.reference}`
        .toLowerCase()
        .includes(q),
    );
  };

  const upcomingFiltered = filterByQuery(upcomingAll);
  const previousFiltered = filterByQuery(previousAll);

  if (bookings.length === 0) {
    return (
      <EmptyState
        title="No bookings yet"
        description="Reserve a meeting or focus room at any KROO branch front desk."
        actionLabel="Show Membership QR"
        onAction={() => navigate('/account?tab=card')}
        rotation={180}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <SegmentedControl
          idPrefix={idPrefix}
          ariaLabel="Booking timeline"
          fullWidthMobile
          showCountOnMobile
          value={activeTab}
          onChange={onTabChange}
          options={[
            { value: 'upcoming', label: 'Upcoming', count: upcomingAll.length },
            { value: 'previous', label: 'Previous', count: previousAll.length },
          ]}
        />

        <div className="w-full sm:w-[260px]">
          <Input
            label="Search bookings"
            hideLabel
            placeholder="Search bookings"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery('')}
            clearLabel="Clear booking search"
            leftIcon={<IconSearch size={15} />}
          />
        </div>
      </div>

      <TabPanel idPrefix={idPrefix} value="upcoming" activeValue={activeTab}>
        {upcomingFiltered.length === 0 ? (
          <EmptyState
            title="No upcoming bookings"
            description={
              q
                ? 'No upcoming bookings match your search.'
                : previousAll.length > 0
                  ? 'You have no upcoming reservations right now, but your previous bookings are available.'
                  : 'Ask the branch front desk to reserve a meeting or focus room.'
            }
            actionLabel={
              q ? 'Clear search' : previousAll.length > 0 ? 'View previous bookings' : undefined
            }
            onAction={
              q
                ? () => setQuery('')
                : previousAll.length > 0
                  ? () => onTabChange('previous')
                  : undefined
            }
            secondaryActionLabel={
              q && previousFiltered.length > 0
                ? `View ${previousFiltered.length} in Previous`
                : undefined
            }
            onSecondaryAction={
              q && previousFiltered.length > 0
                ? () => onTabChange('previous')
                : undefined
            }
            rotation={180}
          />
        ) : (
          <div className={vp.grid2}>
            {upcomingFiltered.map((bk) => (
              <BookingCard key={bk.id} booking={bk} onSelect={setSelected} />
            ))}
          </div>
        )}
      </TabPanel>

      <TabPanel idPrefix={idPrefix} value="previous" activeValue={activeTab}>
        {previousFiltered.length === 0 ? (
          <EmptyState
            title="No previous bookings"
            description={
              q
                ? 'No previous bookings match your search.'
                : 'Completed or cancelled reservations will appear here.'
            }
            actionLabel={q ? 'Clear search' : undefined}
            onAction={q ? () => setQuery('') : undefined}
            secondaryActionLabel={
              q && upcomingFiltered.length > 0
                ? `View ${upcomingFiltered.length} in Upcoming`
                : undefined
            }
            onSecondaryAction={
              q && upcomingFiltered.length > 0
                ? () => onTabChange('upcoming')
                : undefined
            }
            rotation={90}
          />
        ) : (
          <div className={vp.grid2}>
            {previousFiltered.map((bk) => (
              <BookingCard key={bk.id} booking={bk} onSelect={setSelected} />
            ))}
          </div>
        )}
      </TabPanel>

      <BookingDetailModal booking={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export function BookingsScreen() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, cachedData, loading, error, reload } = useBookingsData();

  const rawTab = searchParams.get('tab');
  const explicitTab: BookingsTab | null =
    rawTab === 'upcoming' || rawTab === 'previous' ? rawTab : null;

  const handleTabChange = (next: BookingsTab) => {
    setSearchParams({ tab: next });
  };

  return (
    <AppShell title="Bookings">
      {loading && <BookingsSkeleton />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('/auth')}
          fallbackContent={
            cachedData ? (
              <BookingsContent
                bookings={cachedData}
                explicitTab={explicitTab}
                onTabChange={handleTabChange}
              />
            ) : undefined
          }
        />
      )}

      {!loading && !error && data && (
        <BookingsContent
          bookings={data}
          explicitTab={explicitTab}
          onTabChange={handleTabChange}
        />
      )}
    </AppShell>
  );
}
