import { IconArrowRight, IconCalendar, IconCoffee } from '../../components/icons/Icons';
import { Link } from '../../lib/router';

export function QuickActionsCard({
  upcomingBookingsCount,
}: {
  upcomingBookingsCount: number;
}) {
  return (
    <section aria-label="Quick actions" className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <Link
        to="/cafe"
        className="flex items-center justify-between gap-3 p-4 rounded-[16px] bg-surface border border-token-subtle shadow-token-xs hover:border-token-strong hover:shadow-token-sm transition"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-11 h-11 rounded-[12px] bg-surface-tint text-accent inline-flex items-center justify-center shrink-0">
            <IconCoffee size={20} />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-bold text-ink">Explore Café Menu</div>
            <div className="text-xs text-ink-muted truncate">
              Browse drinks, bakery &amp; snacks
            </div>
          </div>
        </div>
        <IconArrowRight size={16} className="text-accent shrink-0" />
      </Link>

      <Link
        to="/bookings"
        className="flex items-center justify-between gap-3 p-4 rounded-[16px] bg-surface border border-token-subtle shadow-token-xs hover:border-token-strong hover:shadow-token-sm transition"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-11 h-11 rounded-[12px] bg-[#ebf1f6] text-[#1c4263] inline-flex items-center justify-center shrink-0">
            <IconCalendar size={20} />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-bold text-ink">Room Bookings</div>
            <div className="text-xs text-ink-muted truncate tabular-nums">
              {upcomingBookingsCount > 0
                ? `${upcomingBookingsCount} upcoming reservation${upcomingBookingsCount === 1 ? '' : 's'}`
                : 'View room reservations'}
            </div>
          </div>
        </div>
        <IconArrowRight size={16} className="text-accent shrink-0" />
      </Link>
    </section>
  );
}
