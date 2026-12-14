import { useMemo, useState } from 'react';
import { IconSearch } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { FilterPills } from '../../components/ui/SegmentedControl';
import { EmptyState } from '../../components/ui/StateViews';
import { formatDateTime } from '../../lib/formatters';
import type { PointsHistoryItem } from '../../types/api';

type HistoryFilter = 'all' | 'earned' | 'spent';

export function PointsHistoryTab({
  items,
  onBrowseCatalog,
}: {
  items: PointsHistoryItem[];
  onBrowseCatalog: () => void;
}) {
  const [filter, setFilter] = useState<HistoryFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== 'all' && item.kind !== filter) return false;
      if (q) {
        const hay = `${item.label} ${item.branch} ${item.note ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filter, items, query]);

  return (
    <div className="flex flex-col gap-4">
      <Card variant="default" className="p-4 flex items-center justify-between gap-3 flex-wrap">
        <FilterPills
          ariaLabel="Filter points ledger"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: 'All', count: items.length },
            {
              value: 'earned',
              label: 'Earned',
              count: items.filter((i) => i.kind === 'earned').length,
            },
            {
              value: 'spent',
              label: 'Spent',
              count: items.filter((i) => i.kind === 'spent').length,
            },
          ]}
        />

        <div className="w-full sm:w-[250px]">
          <Input
            label="Search points history"
            hideLabel
            placeholder="Search points events"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery('')}
            clearLabel="Clear history search"
            leftIcon={<IconSearch size={15} />}
          />
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          title="No points transactions"
          description={
            items.length === 0
              ? 'Check in with Daily Plus or invite a fellow member to earn your first points.'
              : 'No transactions matched this filter or search query.'
          }
          actionLabel={query || filter !== 'all' ? 'Reset filters' : 'Browse rewards'}
          onAction={() => {
            if (query || filter !== 'all') {
              setQuery('');
              setFilter('all');
            } else {
              onBrowseCatalog();
            }
          }}
        />
      ) : (
        <Card variant="default" className="p-0 overflow-hidden">
          <ul className="divide-y divide-[#141214]/10">
            {filtered.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-3 px-4 sm:px-5 py-3.5"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-ink">{item.label}</div>
                  {item.note && (
                    <div className="text-xs text-ink-secondary mt-0.5">{item.note}</div>
                  )}
                  <div className="text-xs text-ink-muted mt-0.5 tabular-nums">
                    {formatDateTime(item.at)} · {item.branch}
                  </div>
                </div>
                <Badge tone={item.kind === 'earned' ? 'moss' : 'umber'} className="tabular-nums shrink-0">
                  {item.points > 0 ? `+${item.points}` : item.points} pts
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
