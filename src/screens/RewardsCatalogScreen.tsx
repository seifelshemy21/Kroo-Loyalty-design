import { useState } from 'react';
import { GeometricThumb, QrCodeSvg } from '../components/brand/BrandAssets';
import { IconArrowRight, IconInfo, IconQr } from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { FilterPills } from '../components/ui/SegmentedControl';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError, type PerkCode, type PointsPerkOption } from '../types/api';
import { useViewportClasses } from '../utils/responsive';

type RewardFilter = 'all' | 'credit' | 'visit_discount';

const PERK_VISUAL: Record<
  PerkCode,
  { variant: 'drinks' | 'hours' | 'public' | 'room'; tone: 'terracotta' | 'mineral' | 'apricot' | 'moss' }
> = {
  'All Drinks': { variant: 'drinks', tone: 'terracotta' },
  'Free Hours': { variant: 'hours', tone: 'mineral' },
  'Public Area': { variant: 'public', tone: 'apricot' },
  'Room Hours': { variant: 'room', tone: 'moss' },
};

export function RewardsCatalogScreen() {
  const { sessionEmail, dataVersion } = useAuth();
  const { navigate, openRedeemPreview, viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const [filter, setFilter] = useState<RewardFilter>('all');
  const [showMatrix, setShowMatrix] = useState(false);
  const [deskPerk, setDeskPerk] = useState<PointsPerkOption | null>(null);

  const { data, loading, error, reload } = useAsyncData(async () => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    const [points, profile] = await Promise.all([
      krooApiService.getMemberPoints(sessionEmail),
      krooApiService.getMemberProfile(sessionEmail),
    ]);
    return { points, profile };
  }, [sessionEmail, dataVersion]);

  const filteredPerks = data
    ? data.points.perks.filter((p) => filter === 'all' || p.category === filter)
    : [];

  return (
    <AppShell
      title="Rewards Catalog"
      subtitle="See what your current points balance buys right now"
    >
      {loading && <SkeletonScreen rows={3} />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('auth-email')}
        />
      )}

      {!loading && !error && data && (
        <div className="flex flex-col gap-6">
          {/* Live Balance & Rule Banner */}
          <Card variant="terracotta" className="py-[22px] px-6">
            <div className="flex justify-between items-center gap-4 flex-wrap">
              <div>
                <div className="text-xs font-semibold opacity-90">
                  Available to redeem
                </div>
                <div className="tabular-nums text-3xl font-extrabold mt-1">
                  {data.points.availablePoints}{' '}
                  {data.points.availablePoints === 1 ? 'point' : 'points'}
                </div>
                <p className="text-xs opacity-90 mt-1">
                  {data.points.availablePoints === 0
                    ? 'You need at least 1 point to redeem. Earn +2 points per Daily Plus check-in.'
                    : data.points.availablePoints < data.points.maxSpend
                      ? `With fewer than ${data.points.maxSpend} points, one redemption spends all ${data.points.spend} points.`
                      : `One redemption spends up to ${data.points.maxSpend} points.`}
                </p>
              </div>

              <div className="flex gap-2.5 flex-wrap">
                <div className="bg-[#141214]/20 rounded-xl px-3.5 py-2.5 text-center">
                  <div className="text-[11px] opacity-90">Free drinks</div>
                  <strong className="tabular-nums text-lg">
                    {data.profile.freeDrinksCredit}
                  </strong>
                </div>
                <div className="bg-[#141214]/20 rounded-xl px-3.5 py-2.5 text-center">
                  <div className="text-[11px] opacity-90">Free hours</div>
                  <strong className="tabular-nums text-lg">
                    {data.profile.freeHoursCredit}h
                  </strong>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <FilterPills
              value={filter}
              onChange={setFilter}
              options={[
                { value: 'all', label: 'All perks', count: data.points.perks.length },
                { value: 'credit', label: 'In-app credits', count: 2 },
                { value: 'visit_discount', label: 'Front-desk discounts', count: 2 },
              ]}
            />

            <Button
              variant="secondary"
              size="sm"
              leftIcon={<IconInfo size={14} />}
              onClick={() => setShowMatrix((v) => !v)}
            >
              {showMatrix ? 'Hide points chart' : 'Points value chart (1–10)'}
            </Button>
          </div>

          <div className={vp.grid2}>
            {filteredPerks.map((perk) => {
              const visual = PERK_VISUAL[perk.perk];
              return (
                <Card
                  key={perk.perk}
                  variant="elevated"
                  className={`flex flex-col justify-between gap-4 ${
                    perk.eligible ? 'opacity-100' : 'opacity-80'
                  }`}
                >
                  <div className="flex gap-3.5 items-start">
                    <div className="w-24 h-[70px] shrink-0">
                      <GeometricThumb variant={visual.variant} tone={visual.tone} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h2 className="text-lg font-bold text-[#141214]">
                          {perk.title}
                        </h2>
                        <Badge
                          tone={
                            perk.redeemChannel === 'in_app' ? 'terracotta' : 'neutral'
                          }
                        >
                          {perk.redeemChannel === 'in_app' ? 'Instant credit' : 'Front desk'}
                        </Badge>
                      </div>

                      <div
                        className={`text-base font-bold mt-1 ${
                          perk.eligible ? 'text-[#a52517]' : 'text-[#6f6864]'
                        }`}
                      >
                        {perk.valueLabel}
                      </div>

                      <p className="text-xs text-[#534d4a] mt-1.5">
                        {perk.description}
                      </p>
                    </div>
                  </div>

                  {!perk.eligible && perk.ineligibleReason && (
                    <div className="px-3 py-2 rounded-[10px] bg-[#ece7e1] text-xs text-[#534d4a]">
                      {perk.ineligibleReason}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#141214]/10">
                    <span className="tabular-nums text-xs font-bold text-[#534d4a]">
                      {perk.pointsToSpend > 0
                        ? `Uses ${perk.pointsToSpend} ${
                            perk.pointsToSpend === 1 ? 'point' : 'points'
                          }`
                        : '0 points available'}
                    </span>

                    {perk.redeemChannel === 'in_app' ? (
                      <Button
                        variant="primary"
                        size="sm"
                        disabled={!perk.eligible}
                        rightIcon={<IconArrowRight size={14} />}
                        onClick={() => openRedeemPreview(perk.perk)}
                      >
                        Preview redemption
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={!perk.eligible}
                        leftIcon={<IconQr size={14} />}
                        onClick={() => setDeskPerk(perk)}
                      >
                        Desk instructions
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          {showMatrix && (
            <Card variant="default">
              <h3 className="text-base font-bold text-[#141214] mb-1">
                What points buy (1 to 10 points)
              </h3>
              <p className="text-xs text-[#534d4a] mb-3.5">
                Live values returned from GET /members/{'{email}'}/points.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs text-left">
                  <thead>
                    <tr className="border-b border-[#141214]/15 text-[#6f6864]">
                      <th className="py-2 px-2.5">Points</th>
                      <th className="py-2 px-2.5">Public area</th>
                      <th className="py-2 px-2.5">Room hours</th>
                      <th className="py-2 px-2.5">Free drinks</th>
                      <th className="py-2 px-2.5">Free hours</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.points.spendMatrix.map((row) => {
                      const highlighted = row.points === data.points.spend;
                      return (
                        <tr
                          key={row.points}
                          className={`border-b border-[#141214]/10 ${
                            highlighted ? 'bg-[#f8ebe5] font-bold' : 'font-medium'
                          }`}
                        >
                          <td className="tabular-nums py-2 px-2.5">{row.points}</td>
                          <td className="py-2 px-2.5">{row.publicAreaLabel}</td>
                          <td className="py-2 px-2.5">{row.roomHoursLabel}</td>
                          <td className="tabular-nums py-2 px-2.5">
                            {row.freeDrinksCount}
                          </td>
                          <td className="tabular-nums py-2 px-2.5">
                            {row.freeHoursCount}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          <Modal
            open={Boolean(deskPerk)}
            onClose={() => setDeskPerk(null)}
            title={deskPerk?.title ?? 'Front-desk discount'}
            subtitle={`${deskPerk?.valueLabel ?? ''} · ${deskPerk?.pointsToSpend ?? 0} points`}
            maxWidth={440}
          >
            {deskPerk && (
              <div className="flex flex-col gap-5 text-center items-center">
                <div className="p-3.5 bg-white rounded-2xl border border-[#141214]/15">
                  <QrCodeSvg value={data.profile.qrCodeURL} size={168} />
                </div>

                <div className="p-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10 text-left text-xs text-[#534d4a] w-full">
                  <strong className="text-[#141214] block mb-1">
                    How front-desk discounts work
                  </strong>
                  {deskPerk.deskInstruction}
                </div>

                <div className="flex gap-2.5 w-full">
                  <Button
                    variant="secondary"
                    fullWidth
                    onClick={() => setDeskPerk(null)}
                  >
                    Close
                  </Button>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => {
                      setDeskPerk(null);
                      navigate('membership-card');
                    }}
                  >
                    Open Membership Card
                  </Button>
                </div>
              </div>
            )}
          </Modal>
        </div>
      )}
    </AppShell>
  );
}
