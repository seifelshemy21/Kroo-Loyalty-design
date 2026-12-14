import { KrooGeometricAccent } from '../../components/brand/BrandAssets';
import { IconArrowRight, IconCoffee, IconClock } from '../../components/icons/Icons';
import { Card } from '../../components/ui/Card';
import { Link } from '../../lib/router';
import type { MemberProfileResponse } from '../../types/api';

export function PointsHeroCard({ profile }: { profile: MemberProfileResponse }) {
  return (
    <Card variant="terracotta" className="p-5 sm:p-6">
      <div className="absolute -right-3 -bottom-3 opacity-90" aria-hidden="true">
        <KrooGeometricAccent
          primaryColor="#a52517"
          secondaryColor="#f4f1ed"
          rotationDeg={90}
          size={112}
        />
      </div>

      <div className="relative flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-ink bg-surface px-2.5 py-0.5 rounded-full">
              Points balance
            </span>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-[2.75rem] font-extrabold leading-none tracking-tight text-white tabular-nums">
                {profile.points}
              </span>
              <span className="text-lg font-bold text-ink">pts</span>
            </div>
          </div>

          <Link
            to="/rewards"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] bg-surface-dark text-on-dark text-sm font-semibold hover:bg-[#272427] transition-colors shrink-0"
          >
            <span>Redeem points</span>
            <IconArrowRight size={15} />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface text-ink text-xs font-semibold tabular-nums">
            <IconCoffee size={13} className="text-accent" />
            {profile.freeDrinksCredit} free{' '}
            {profile.freeDrinksCredit === 1 ? 'drink credit' : 'drinks credit'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface text-ink text-xs font-semibold tabular-nums">
            <IconClock size={13} className="text-accent" />
            {profile.freeHoursCredit} free{' '}
            {profile.freeHoursCredit === 1 ? 'hour credit' : 'hours credit'}
          </span>
        </div>
      </div>
    </Card>
  );
}
