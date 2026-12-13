import { useMemo, useState } from 'react';
import { IconSearch } from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { FilterPills } from '../components/ui/SegmentedControl';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError, type PointsHistoryType } from '../types/api';
import { formatDateTime } from '../utils/formatters';
import { useViewportClasses } from '../utils/responsive';

type KindFilter = 'all' | 'earned' | 'spent';

const TYPE_LABEL: Record<PointsHistoryType, string> = {
  checkin: 'Check-in',
  referral_given: 'Referral',
  referral_received: 'Referral',
  opening_balance: 'Opening',
  adjustment: 'Adjustment',
  public_area: 'Public Area',
  room_hours: 'Room Hours',
  drinks: 'Drinks',
  hours: 'Free Hours',
};

export function PointsHistoryScreen() {
  const { sessionEmail, dataVersion } = useAuth();
  const { navigate, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const [kindFilter, setKindFilter] = useState<KindFilter>('all');
  const [query, setQuery] = useState('');

  const { data, loading, error, reload } = useAsyncData(async () => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    const [profile, history] = await Promise.all([
      krooApiService.getMemberProfile(sessionEmail),
      krooApiService.getPointsHistory(sessionEmail),
    ]);
    return { profile, history };
  }, [sessionEmail, dataVersion]);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data.history.filter((item) => {
      if (kindFilter !== 'all' && item.kind !== kindFilter) return false;
      if (q) {
        const hay = `${item.label} ${item.branch} ${item.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data, kindFilter, query]);

  const totals = useMemo(() => {
    if (!data) return { earned: 0, spent: 0 };
    return data.history.reduce(
      (acc, item) => {
        if (item.kind === 'earned') acc.earned += item.points;
        else acc.spent += Math.abs(item.points);
        return acc;
      },
      { earned: 0, spent: 0 },
    );
  }, [data]);

  return (
    <AppShell
      title="Points History"
      subtitle="Every time points were earned or spent, newest first"
    >
      {loading && <SkeletonScreen rows={4} />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('auth-email')}
        />
      )}

      {!loading && !error && data && (
        <div className="flex flex-col gap-5">
          <div className={vp.grid3}>
            <Card variant="terracotta" className="p-[18px]">
              <div className="text-xs font-semibold opacity-90">Current balance</div>
              <div className="tabular-nums text-3xl font-extrabold mt-1">
                {data.profile.points} pts
              </div>
            </Card>
            <Card variant="default" className="p-[18px]">
              <div className="text-xs font-semibold text-[#6f6864]">Total earned</div>
              <div className="tabular-nums text-3xl font-bold mt-1 text-[#35582a]">
                +{totals.earned}
              </div>
            </Card>
            <Card variant="default" className="p-[18px]">
              <div className="text-xs font-semibold text-[#6f6864]">Total spent</div>
              <div className="tabular-nums text-3xl font-bold mt-1 text-[#a52517]">
                -{totals.spent}
              </div>
            </Card>
          </div>

          <Card variant="default" className="p-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <FilterPills
                value={kindFilter}
                onChange={setKindFilter}
                options={[
                  { value: 'all', label: 'All', count: data.history.length },
                  {
                    value: 'earned',
                    label: 'Earned',
                    count: data.history.filter((i) => i.kind === 'earned').length,
                  },
                  {
                    value: 'spent',
                    label: 'Spent',
                    count: data.history.filter((i) => i.kind === 'spent').length,
                  },
                ]}
              />
              <div className="min-w-[230px] flex-initial w-full sm:w-[280px]">
                <Input
                  placeholder="Search check-ins, referrals, branches"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  leftIcon={<IconSearch size={15} />}
                />
              </div>
            </div>
          </Card>

          {filtered.length === 0 ? (
            <EmptyState
              title="No matching points events"
              description={
                data.history.length === 0
                  ? 'You have no points transactions yet. Check in with Daily Plus at the front desk to earn +2 points.'
                  : 'Try clearing your search or switching the earned/spent filter.'
              }
              actionLabel={
                query || kindFilter !== 'all' ? 'Reset filters' : 'Explore rewards'
              }
              onAction={() => {
                if (query || kindFilter !== 'all') {
                  setQuery('');
                  setKindFilter('all');
                } else {
                  navigate('rewards');
                }
              }}
              rotation={90}
            />
          ) : (
            <Card variant="default" className="p-3">
              <div className="flex flex-col gap-3">
                {filtered.map((item) => {
                  const earned = item.kind === 'earned';
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3.5 px-4 py-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-[#141214]">
                            {item.label}
                          </span>
                          <Badge tone="neutral">{TYPE_LABEL[item.type]}</Badge>
                        </div>
                        <div className="text-xs text-[#6f6864] mt-1">
                          {item.branch} · {formatDateTime(item.at)}
                        </div>
                        {item.note && (
                          <div className="text-xs text-[#534d4a] mt-1">
                            {item.note}
                          </div>
                        )}
                      </div>

                      <Badge tone={earned ? 'moss' : 'umber'}>
                        <span className="tabular-nums text-sm">
                          {earned ? `+${item.points}` : item.points} pts
                        </span>
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}
        </div>
      )}
    </AppShell>
  );
}
