import { useLab } from '../../context/labState';
import { useViewportClasses } from '../../lib/responsive';
import { Card } from './Card';

export function SkeletonBlock({
  width = '100%',
  height = 16,
  radius = 8,
  className = '',
}: {
  width?: string | number;
  height?: number;
  radius?: number;
  className?: string;
}) {
  return (
    <div
      className={`animate-pulse bg-surface-muted ${className}`}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

export function HomeSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading home summary">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_316px] gap-5">
        <Card variant="default" className="flex flex-col gap-4">
          <SkeletonBlock width="35%" height={14} />
          <SkeletonBlock width="45%" height={46} />
          <SkeletonBlock width="70%" height={18} />
        </Card>
        <Card variant="default" className="flex flex-col gap-3 items-center">
          <SkeletonBlock width={116} height={116} radius={10} />
          <SkeletonBlock width="60%" height={14} />
          <SkeletonBlock width="100%" height={40} radius={10} />
        </Card>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card variant="default" className="flex flex-col gap-3">
          <SkeletonBlock width="45%" height={18} />
          <SkeletonBlock width="100%" height={12} radius={99} />
          <SkeletonBlock width="80%" height={14} />
        </Card>
        <Card variant="default" className="flex flex-col gap-3">
          <SkeletonBlock width="45%" height={18} />
          <SkeletonBlock width="100%" height={44} />
          <SkeletonBlock width="100%" height={44} />
        </Card>
      </div>
    </div>
  );
}

export function RewardsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading rewards">
      <Card variant="default" className="flex items-center justify-between gap-4 flex-wrap">
        <SkeletonBlock width="40%" height={26} />
        <SkeletonBlock width="100%" height={38} radius={99} className="max-w-[180px]" />
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} variant="default" className="flex flex-col gap-3">
            <SkeletonBlock width="55%" height={18} />
            <SkeletonBlock width="40%" height={28} />
            <SkeletonBlock width="90%" height={14} />
            <SkeletonBlock width="100%" height={42} radius={10} />
          </Card>
        ))}
      </div>
    </div>
  );
}

export function CafeMenuSkeleton() {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading café menu">
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonBlock key={i} width={84} height={38} radius={99} />
        ))}
      </div>
      <div className={vp.cafeGrid}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} variant="default" className="p-2.5 sm:p-3 flex flex-col gap-2.5">
            <SkeletonBlock width="100%" height={96} radius={10} />
            <SkeletonBlock width="75%" height={15} />
            <SkeletonBlock width="90%" height={12} />
            <SkeletonBlock width="45%" height={16} />
          </Card>
        ))}
      </div>
    </div>
  );
}

export function CafeProductSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading menu item">
      <SkeletonBlock width={130} height={36} radius={10} />
      <Card variant="default" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SkeletonBlock width="100%" height={220} radius={16} />
        <div className="flex flex-col gap-3">
          <SkeletonBlock width="30%" height={22} radius={99} />
          <SkeletonBlock width="70%" height={30} />
          <SkeletonBlock width="40%" height={24} />
          <SkeletonBlock width="100%" height={56} />
        </div>
      </Card>
    </div>
  );
}

export function BookingsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading bookings">
      <Card variant="default" className="flex justify-between gap-3 flex-wrap">
        <SkeletonBlock width="100%" height={40} radius={99} className="max-w-[220px]" />
        <SkeletonBlock width="100%" height={44} radius={10} className="max-w-[240px]" />
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {Array.from({ length: 2 }).map((_, i) => (
          <Card key={i} variant="default" className="flex flex-col gap-3">
            <SkeletonBlock width="60%" height={20} />
            <SkeletonBlock width="75%" height={14} />
            <SkeletonBlock width="50%" height={14} />
            <SkeletonBlock width="100%" height={40} radius={10} />
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AccountSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading account">
      <SkeletonBlock width="100%" height={44} radius={99} className="max-w-[320px]" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card variant="default" className="flex flex-col gap-3">
          <SkeletonBlock width="50%" height={20} />
          <SkeletonBlock width="100%" height={140} radius={16} />
        </Card>
        <Card variant="default" className="flex flex-col gap-3">
          <SkeletonBlock width="50%" height={20} />
          <SkeletonBlock width="100%" height={44} />
          <SkeletonBlock width="100%" height={44} />
        </Card>
      </div>
    </div>
  );
}

export function ActivitySkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading activity">
      <SkeletonBlock width="100%" height={56} radius={16} />
      <Card variant="default" className="flex flex-col gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonBlock key={i} width="100%" height={54} radius={10} />
        ))}
      </Card>
    </div>
  );
}
