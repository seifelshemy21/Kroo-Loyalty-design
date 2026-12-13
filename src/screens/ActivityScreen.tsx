import { useMemo, useState } from 'react';
import { IconCoffee, IconMapPin, IconReceipt } from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError } from '../types/api';
import {
  formatCurrencyEgp,
  formatDateShort,
  formatDateTime,
} from '../utils/formatters';

type ActivityTab = 'all' | 'visits' | 'cafe' | 'invoices';

export function ActivityScreen() {
  const { sessionEmail, dataVersion } = useAuth();
  const { navigate } = useLab();
  const [tab, setTab] = useState<ActivityTab>('all');

  const { data, loading, error, reload } = useAsyncData(async () => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    const [page, bookings] = await Promise.all([
      krooApiService.getMemberPage(sessionEmail),
      krooApiService.getBookings(sessionEmail),
    ]);
    return { page, bookings };
  }, [sessionEmail, dataVersion]);

  const timeline = useMemo(() => {
    if (!data) return [];
    const items: Array<{
      id: string;
      kind: 'visits' | 'cafe' | 'invoices';
      at: string;
      title: string;
      subtitle: string;
      badgeLabel: string;
      badgeTone: 'moss' | 'terracotta' | 'mineral' | 'neutral' | 'umber';
      meta: string;
    }> = [];

    for (const v of data.page.visits) {
      items.push({
        id: v.id,
        kind: 'visits',
        at: v.at,
        title: `${v.checkInType} · ${v.areaType}`,
        subtitle: `${v.branch} · Duration ${v.durationLabel}${
          v.discountApplied ? ` · ${v.discountApplied}` : ''
        }`,
        badgeLabel: v.pointsEarned > 0 ? `+${v.pointsEarned} pts` : 'Checked in',
        badgeTone: v.pointsEarned > 0 ? 'moss' : 'neutral',
        meta: formatDateTime(v.at),
      });
    }

    for (const c of data.page.cafeOrders) {
      items.push({
        id: c.id,
        kind: 'cafe',
        at: c.at,
        title: `Café order: ${c.items.join(', ')}`,
        subtitle: `${c.branch}${
          c.paidWithFreeDrinks > 0
            ? ` · Used ${c.paidWithFreeDrinks} free drink credit`
            : ''
        }`,
        badgeLabel:
          c.totalEgp === 0 ? 'Free credit' : formatCurrencyEgp(c.totalEgp),
        badgeTone: c.paidWithFreeDrinks > 0 ? 'terracotta' : 'neutral',
        meta: formatDateTime(c.at),
      });
    }

    for (const inv of data.page.invoices) {
      items.push({
        id: inv.id,
        kind: 'invoices',
        at: inv.issuedAt,
        title: `Invoice ${inv.invoiceNumber}`,
        subtitle: `${inv.branch} · Due ${formatDateShort(inv.dueAt)}`,
        badgeLabel: `${formatCurrencyEgp(inv.totalEgp)} · ${inv.status}`,
        badgeTone: inv.status === 'paid' ? 'moss' : 'umber',
        meta: formatDateShort(inv.issuedAt),
      });
    }

    return items
      .filter((item) => tab === 'all' || item.kind === tab)
      .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
  }, [data, tab]);

  return (
    <AppShell
      title="Activity"
      subtitle="Your branch visits, café orders, and invoice updates"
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
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <SegmentedControl
              value={tab}
              onChange={setTab}
              options={[
                {
                  value: 'all',
                  label: 'All',
                  count:
                    data.page.visits.length +
                    data.page.cafeOrders.length +
                    data.page.invoices.length,
                },
                {
                  value: 'visits',
                  label: 'Visits',
                  count: data.page.visits.length,
                },
                {
                  value: 'cafe',
                  label: 'Café orders',
                  count: data.page.cafeOrders.length,
                },
                {
                  value: 'invoices',
                  label: 'Invoices',
                  count: data.page.invoices.length,
                },
              ]}
            />
          </div>

          {timeline.length === 0 ? (
            <EmptyState
              title="No activity recorded yet"
              description="Front-desk check-ins, café orders, and room invoices appear here automatically after your first visit."
              actionLabel="View Membership Card"
              onAction={() => navigate('membership-card')}
              rotation={270}
            />
          ) : (
            <Card variant="default" className="p-3">
              <div className="flex flex-col gap-3">
                {timeline.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3.5 px-4 py-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-[34px] h-[34px] rounded-[10px] bg-white border border-[#141214]/10 inline-flex items-center justify-center shrink-0 text-[#a52517]">
                        {item.kind === 'cafe' ? (
                          <IconCoffee size={16} />
                        ) : item.kind === 'invoices' ? (
                          <IconReceipt size={16} />
                        ) : (
                          <IconMapPin size={16} />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#141214]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#534d4a] mt-0.5">
                          {item.subtitle}
                        </div>
                        <div className="text-[11px] text-[#6f6864] mt-0.5">
                          {item.meta}
                        </div>
                      </div>
                    </div>

                    <Badge tone={item.badgeTone}>{item.badgeLabel}</Badge>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </AppShell>
  );
}
