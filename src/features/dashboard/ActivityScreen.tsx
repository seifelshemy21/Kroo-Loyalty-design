import { useMemo, useState } from 'react';
import { IconArrowLeft, IconSearch } from '../../components/icons/Icons';
import { AppShell } from '../../components/layout/AppShell';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { FilterPills } from '../../components/ui/SegmentedControl';
import { ActivitySkeleton } from '../../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../../components/ui/StateViews';
import { useActivityData } from '../../hooks/useActivityData';
import { formatDateTime } from '../../lib/formatters';
import { Link } from '../../lib/router';
import { useNavigate, useSearchParams } from '../../lib/routerState';
import type { UnifiedActivityItem } from '../../types/api';

type ActivityCategoryFilter = 'all' | UnifiedActivityItem['category'];

const CATEGORY_LABELS: Record<UnifiedActivityItem['category'], string> = {
  points: 'Points',
  visit: 'Visit',
  cafe: 'Café',
  invoice: 'Invoice',
};

function ActivityList({
  items,
  category,
  onCategoryChange,
  query,
  onQueryChange,
}: {
  items: UnifiedActivityItem[];
  category: ActivityCategoryFilter;
  onCategoryChange: (next: ActivityCategoryFilter) => void;
  query: string;
  onQueryChange: (next: string) => void;
}) {
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (q) {
        const hay = `${item.title} ${item.subtitle} ${item.branch} ${item.amountLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, items, query]);

  return (
    <div className="flex flex-col gap-5">
      <Card variant="default" className="p-4 flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <FilterPills
            ariaLabel="Filter activity by category"
            value={category}
            onChange={onCategoryChange}
            options={[
              { value: 'all', label: 'All', count: items.length },
              {
                value: 'points',
                label: 'Points',
                count: items.filter((i) => i.category === 'points').length,
              },
              {
                value: 'visit',
                label: 'Visits',
                count: items.filter((i) => i.category === 'visit').length,
              },
              {
                value: 'cafe',
                label: 'Café',
                count: items.filter((i) => i.category === 'cafe').length,
              },
              {
                value: 'invoice',
                label: 'Invoices',
                count: items.filter((i) => i.category === 'invoice').length,
              },
            ]}
          />

          <div className="w-full sm:w-[260px]">
            <Input
              label="Search activity"
              hideLabel
              placeholder="Search activity or branch"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onClear={() => onQueryChange('')}
              clearLabel="Clear activity search"
              leftIcon={<IconSearch size={15} />}
            />
          </div>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching activity"
          description={
            items.length === 0
              ? 'No member visits, points, or café activity have been recorded yet.'
              : 'Try clearing your search or choosing another activity category.'
          }
          actionLabel={query || category !== 'all' ? 'Reset filters' : undefined}
          onAction={
            query || category !== 'all'
              ? () => {
                  onCategoryChange('all');
                  onQueryChange('');
                }
              : undefined
          }
          rotation={90}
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
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge tone="neutral">{CATEGORY_LABELS[item.category]}</Badge>
                    <span className="text-sm font-bold text-ink">{item.title}</span>
                  </div>
                  <div className="text-xs text-ink-secondary mt-1">
                    {item.subtitle}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5 tabular-nums">
                    {formatDateTime(item.at)} · {item.branch}
                  </div>
                </div>
                <Badge tone={item.amountTone} className="shrink-0">
                  {item.amountLabel}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}

export function ActivityScreen() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, cachedData, loading, error, reload } = useActivityData();
  const [query, setQuery] = useState('');

  const paramCat = searchParams.get('category');
  const category: ActivityCategoryFilter =
    paramCat === 'points' ||
    paramCat === 'visit' ||
    paramCat === 'cafe' ||
    paramCat === 'invoice'
      ? paramCat
      : 'all';

  const handleCategoryChange = (next: ActivityCategoryFilter) => {
    setSearchParams({ category: next === 'all' ? null : next });
  };

  return (
    <AppShell
      title="Activity"
      subtitle="Chronological history of your visits, points, café orders, and invoices"
    >
      <div className="mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 min-h-[38px] text-xs font-semibold text-accent hover:underline"
        >
          <IconArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </div>

      {loading && <ActivitySkeleton />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('/auth')}
          fallbackContent={
            cachedData ? (
              <ActivityList
                items={cachedData}
                category={category}
                onCategoryChange={handleCategoryChange}
                query={query}
                onQueryChange={setQuery}
              />
            ) : undefined
          }
        />
      )}

      {!loading && !error && data && (
        <ActivityList
          items={data}
          category={category}
          onCategoryChange={handleCategoryChange}
          query={query}
          onQueryChange={setQuery}
        />
      )}
    </AppShell>
  );
}
