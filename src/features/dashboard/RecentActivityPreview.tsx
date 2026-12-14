import { IconChevronRight } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { formatDateShort } from '../../lib/formatters';
import { Link } from '../../lib/router';
import type { UnifiedActivityItem } from '../../types/api';

export function RecentActivityPreview({
  items,
}: {
  items: UnifiedActivityItem[];
}) {
  const preview = items.slice(0, 4);

  return (
    <Card variant="default" className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-ink">Recent Activity</h2>
        <Link
          to="/activity"
          className="inline-flex items-center gap-1 min-h-[36px] text-xs font-semibold text-accent hover:underline"
        >
          <span>View all</span>
          <IconChevronRight size={14} />
        </Link>
      </div>

      {preview.length === 0 ? (
        <p className="text-sm text-ink-muted py-3">
          No activity recorded yet. Check in at the front desk to start building your timeline.
        </p>
      ) : (
        <ul className="divide-y divide-[#141214]/10">
          {preview.map((item) => (
            <li key={item.id}>
              <Link
                to={`/activity?category=${item.category}`}
                className="flex items-center justify-between gap-3 py-3 hover:bg-surface-subtle/80 -mx-2 px-2 rounded-[10px] transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5 truncate">
                    {formatDateShort(item.at)} · {item.branch}
                  </div>
                </div>
                <Badge tone={item.amountTone}>{item.amountLabel}</Badge>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
