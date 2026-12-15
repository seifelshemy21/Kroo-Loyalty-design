import { useState } from 'react';
import { GeometricThumb } from '../../components/brand/BrandAssets';
import { IconArrowRight, IconChevronRight } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useLab } from '../../context/labState';
import { useViewportClasses } from '../../lib/responsive';
import type { PointsPerkOption, SpendMatrixRow } from '../../types/api';

export function RewardsCatalogTab({
  perks,
  spendMatrix,
  currentSpend,
  onSelectPerk,
}: {
  perks: PointsPerkOption[];
  spendMatrix: SpendMatrixRow[];
  currentSpend: number;
  onSelectPerk: (perk: PointsPerkOption) => void;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const [matrixOpen, setMatrixOpen] = useState(false);
  const matrixPanelId = 'kroo-spend-matrix-panel';

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div className={vp.grid2}>
        {perks.map((perk) => {
          const thumbVariant =
            perk.perk === 'All Drinks'
              ? 'drinks'
              : perk.perk === 'Free Hours'
                ? 'hours'
                : perk.perk === 'Public Area'
                  ? 'public'
                  : 'room';

          return (
            <Card
              key={perk.perk}
              variant="default"
              className="flex flex-col justify-between gap-3.5"
            >
              <div className="flex gap-3 items-start">
                <div className="w-16 h-12 sm:w-[84px] sm:h-[60px] shrink-0">
                  <GeometricThumb
                    variant={thumbVariant}
                    tone={perk.redeemChannel === 'in_app' ? 'accent' : 'neutral'}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <h2 className="text-base font-bold text-ink leading-snug">
                      {perk.title}
                    </h2>
                    <Badge tone={perk.redeemChannel === 'in_app' ? 'accent' : 'info'}>
                      {perk.redeemChannel === 'in_app' ? 'Instant credit' : 'Front desk'}
                    </Badge>
                  </div>
                  <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                    {perk.description}
                  </p>
                </div>
              </div>

              <div className={`pt-3 border-t border-token-subtle ${vp.stackRow}`}>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-ink">{perk.valueLabel}</div>
                  <div className="text-xs text-ink-muted tabular-nums mt-0.5">
                    {perk.eligible
                      ? `Spends ${perk.pointsToSpend} pts`
                      : perk.ineligibleReason}
                  </div>
                </div>

                <Button
                  variant={perk.eligible ? 'primary' : 'secondary'}
                  size="sm"
                  className="w-full sm:w-auto shrink-0"
                  rightIcon={<IconArrowRight size={14} />}
                  onClick={() => onSelectPerk(perk)}
                >
                  {perk.eligible ? 'Preview' : 'Details'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Collapsible 1–10 Points Guide (progressive disclosure) */}
      <Card variant="default" padding="none" className="overflow-hidden">
        <button
          type="button"
          aria-expanded={matrixOpen}
          aria-controls={matrixPanelId}
          onClick={() => setMatrixOpen((open) => !open)}
          className="w-full min-h-[44px] px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-surface-subtle transition-colors"
        >
          <div className="min-w-0">
            <div className="text-sm font-bold text-ink">1–10 Points Guide</div>
            <div className="text-xs text-ink-muted mt-0.5 tabular-nums">
              {currentSpend > 0
                ? `Current redemption tier: ${currentSpend} pts`
                : 'Spend 1 to 10 points per redemption'}
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent shrink-0">
            <span>{matrixOpen ? 'Hide' : 'View'}</span>
            <IconChevronRight
              size={15}
              className={`transition-transform duration-150 ${matrixOpen ? 'rotate-90' : ''}`}
            />
          </span>
        </button>

        {matrixOpen && (
          <div id={matrixPanelId} className="border-t border-token-subtle">
            <ul
              className={`${
                vp.isMobile ? 'divide-y' : 'md:hidden divide-y'
              } divide-divider tabular-nums`}
            >
              {spendMatrix.map((row) => {
                const highlighted = row.points === currentSpend;
                return (
                  <li
                    key={row.points}
                    className={`px-4 py-3 ${highlighted ? 'bg-surface-tint' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-ink">{row.points} pts</span>
                        {highlighted && (
                          <Badge tone="accent" className="px-2 py-0.5">
                            Current
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-ink">
                        Public Area: {row.publicAreaLabel}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-1.5 text-xs text-ink-secondary">
                      <div>
                        <span className="text-ink-muted block text-xs">Rooms</span>
                        <span className="font-semibold text-ink">{row.roomHoursLabel}</span>
                      </div>
                      <div>
                        <span className="text-ink-muted block text-xs">Drinks</span>
                        <span className="font-semibold text-ink">{row.freeDrinksCount}</span>
                      </div>
                      <div>
                        <span className="text-ink-muted block text-xs">Hours</span>
                        <span className="font-semibold text-ink">{row.freeHoursCount}h</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className={`${vp.isMobile ? 'hidden' : 'hidden md:block'} overflow-x-auto`}>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-surface-subtle text-ink-muted border-b border-token-subtle">
                    <th scope="col" className="py-2.5 px-4 font-semibold">Points</th>
                    <th scope="col" className="py-2.5 px-4 font-semibold">Public Area</th>
                    <th scope="col" className="py-2.5 px-4 font-semibold">Room Hours</th>
                    <th scope="col" className="py-2.5 px-4 font-semibold">Free Drinks</th>
                    <th scope="col" className="py-2.5 px-4 font-semibold">Free Hours</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-divider tabular-nums">
                  {spendMatrix.map((row) => {
                    const highlighted = row.points === currentSpend;
                    return (
                      <tr
                        key={row.points}
                        className={highlighted ? 'bg-surface-tint font-semibold text-ink' : 'text-ink-secondary'}
                      >
                        <td className="py-2.5 px-4 font-bold text-ink">{row.points} pts</td>
                        <td className="py-2.5 px-4">{row.publicAreaLabel}</td>
                        <td className="py-2.5 px-4">{row.roomHoursLabel}</td>
                        <td className="py-2.5 px-4">{row.freeDrinksCount}</td>
                        <td className="py-2.5 px-4">{row.freeHoursCount}h</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
