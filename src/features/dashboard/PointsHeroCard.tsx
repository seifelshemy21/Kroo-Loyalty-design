import { KrooGeometricAccent } from '../../components/brand/BrandAssets';
import { IconArrowRight, IconClock, IconCoffee } from '../../components/icons/Icons';
import { buttonClassName } from '../../components/ui/buttonStyles';
import { Card } from '../../components/ui/Card';
import { Link } from '../../lib/router';
import type { MemberProfileResponse } from '../../types/api';

export function PointsHeroCard({ profile }: { profile: MemberProfileResponse }) {
  return (
    <Card variant="terracotta" padding="lg">
      <div className="absolute -right-3 -bottom-3 opacity-60" aria-hidden="true">
        <KrooGeometricAccent
          primaryColor="var(--kroo-burnt-umber)"
          secondaryColor="var(--kroo-off-white)"
          rotationDeg={90}
          size={112}
        />
      </div>

      <div className="relative flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-ink">
              Points balance
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl sm:text-[2.75rem] font-bold leading-none tracking-tight text-on-accent tabular-nums">
                {profile.points}
              </span>
              <span className="text-xl font-bold text-on-accent">pts</span>
            </div>
          </div>

          <Link
            to="/rewards"
            className={buttonClassName({ variant: 'dark', size: 'md', className: 'shrink-0' })}
          >
            <span>Redeem</span>
            <IconArrowRight size={15} />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface text-ink text-xs font-semibold tabular-nums">
            <IconCoffee size={13} className="text-accent" />
            {profile.freeDrinksCredit} free{' '}
            {profile.freeDrinksCredit === 1 ? 'drink' : 'drinks'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface text-ink text-xs font-semibold tabular-nums">
            <IconClock size={13} className="text-accent" />
            {profile.freeHoursCredit} free{' '}
            {profile.freeHoursCredit === 1 ? 'hour' : 'hours'}
          </span>
        </div>
      </div>
    </Card>
  );
}
