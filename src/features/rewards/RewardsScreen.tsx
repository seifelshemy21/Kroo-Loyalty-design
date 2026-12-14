import { useId, useState } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { Badge, TierBadge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { SegmentedControl, TabPanel } from '../../components/ui/SegmentedControl';
import { RewardsSkeleton } from '../../components/ui/Skeleton';
import { ErrorState } from '../../components/ui/StateViews';
import { useRewardsData, type RewardsDataPayload } from '../../hooks/useRewardsData';
import { useNavigate, useSearchParams } from '../../lib/routerState';
import type { PerkCode, PointsPerkOption } from '../../types/api';
import { PointsHistoryTab } from './PointsHistoryTab';
import { RedemptionFlowModal } from './RedemptionFlowModal';
import { RewardsCatalogTab } from './RewardsCatalogTab';
import { TierGuideTab } from './TierGuideTab';

type RewardsTab = 'catalog' | 'history' | 'tiers';

function RewardsContent({
  payload,
  activeTab,
  onTabChange,
  onSelectPerk,
}: {
  payload: RewardsDataPayload;
  activeTab: RewardsTab;
  onTabChange: (next: RewardsTab) => void;
  onSelectPerk: (perk: PointsPerkOption) => void;
}) {
  const idPrefix = useId();
  const { profile, points, history } = payload;

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {/* Contextual balance & credits summary */}
      <Card variant="default" className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center justify-between sm:justify-start gap-3">
          <div>
            <div className="text-xs text-ink-muted">Available to redeem</div>
            <div className="text-xl sm:text-2xl font-extrabold text-ink tabular-nums">
              {points.availablePoints} pts
            </div>
          </div>
          <span className="h-7 w-px bg-[#141214]/10 hidden sm:block" aria-hidden="true" />
          <TierBadge tier={profile.tier.tierName} />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge tone="neutral" className="tabular-nums">
            {profile.freeDrinksCredit} drinks · {profile.freeHoursCredit}h credits
          </Badge>
        </div>
      </Card>

      {/* URL-synced tabs outside padded card for full mobile width */}
      <div>
        <SegmentedControl
          idPrefix={idPrefix}
          ariaLabel="Rewards sections"
          fullWidthMobile
          value={activeTab}
          onChange={onTabChange}
          options={[
            { value: 'catalog', label: 'Catalog', count: points.perks.length },
            { value: 'history', label: 'History', count: history.length },
            { value: 'tiers', label: 'Tiers' },
          ]}
        />
      </div>

      <TabPanel idPrefix={idPrefix} value="catalog" activeValue={activeTab}>
        <RewardsCatalogTab
          perks={points.perks}
          spendMatrix={points.spendMatrix}
          currentSpend={points.spend}
          onSelectPerk={onSelectPerk}
        />
      </TabPanel>

      <TabPanel idPrefix={idPrefix} value="history" activeValue={activeTab}>
        <PointsHistoryTab
          items={history}
          onBrowseCatalog={() => onTabChange('catalog')}
        />
      </TabPanel>

      <TabPanel idPrefix={idPrefix} value="tiers" activeValue={activeTab}>
        <TierGuideTab
          tier={profile.tier}
          tiersTable={points.tiersTable}
          earningRules={points.earningRules}
        />
      </TabPanel>
    </div>
  );
}

export function RewardsScreen() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    data,
    cachedData,
    loading,
    error,
    reload,
    previewRedemption,
    confirmRedemption,
  } = useRewardsData();
  const [selectedPerkCode, setSelectedPerkCode] = useState<PerkCode | null>(null);

  const rawTab = searchParams.get('tab');
  const activeTab: RewardsTab =
    rawTab === 'history' || rawTab === 'tiers' ? rawTab : 'catalog';

  const handleTabChange = (next: RewardsTab) => {
    setSearchParams({ tab: next === 'catalog' ? null : next });
  };

  const activeData = data ?? cachedData;
  const activePerk =
    selectedPerkCode && activeData
      ? activeData.points.perks.find((p) => p.perk === selectedPerkCode) ?? null
      : null;

  return (
    <AppShell
      title="Rewards"
      subtitle="Redeem loyalty points, inspect points history, and compare KROO tiers"
    >
      {loading && <RewardsSkeleton />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('/auth')}
          fallbackContent={
            cachedData ? (
              <RewardsContent
                payload={cachedData}
                activeTab={activeTab}
                onTabChange={handleTabChange}
                onSelectPerk={(p) => setSelectedPerkCode(p.perk)}
              />
            ) : undefined
          }
        />
      )}

      {!loading && !error && data && (
        <RewardsContent
          payload={data}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onSelectPerk={(p) => setSelectedPerkCode(p.perk)}
        />
      )}

      {activeData && (
        <RedemptionFlowModal
          perk={activePerk}
          currentPoints={activeData.profile.points}
          currentDrinks={activeData.profile.freeDrinksCredit}
          currentHours={activeData.profile.freeHoursCredit}
          onClose={() => setSelectedPerkCode(null)}
          onPreview={previewRedemption}
          onConfirm={confirmRedemption}
          onViewHistory={() => handleTabChange('history')}
        />
      )}
    </AppShell>
  );
}
