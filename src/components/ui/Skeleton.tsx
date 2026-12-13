import { Card } from './Card';

export function SkeletonBlock({
  width = '100%',
  height = 16,
  radius = 8,
}: {
  width?: string | number;
  height?: number;
  radius?: number;
}) {
  return (
    <div
      className="animate-pulse bg-[#ece7e1]"
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

export function SkeletonScreen({ rows = 3 }: { rows?: number }) {
  return (
    <div
      className="flex flex-col gap-5"
      aria-busy="true"
      aria-label="Loading content"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card variant="default">
          <div className="flex flex-col gap-3">
            <SkeletonBlock width="40%" height={14} />
            <SkeletonBlock width="55%" height={36} />
            <SkeletonBlock width="70%" height={14} />
          </div>
        </Card>
        <Card variant="default">
          <div className="flex flex-col gap-3">
            <SkeletonBlock width="45%" height={14} />
            <SkeletonBlock width="65%" height={30} />
            <SkeletonBlock width="80%" height={14} />
          </div>
        </Card>
      </div>
      <Card variant="default">
        <div className="flex flex-col gap-3">
          <SkeletonBlock width="30%" height={18} />
          {Array.from({ length: rows }).map((_, i) => (
            <SkeletonBlock key={i} width="100%" height={52} radius={12} />
          ))}
        </div>
      </Card>
    </div>
  );
}
