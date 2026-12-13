import type { ReactNode } from 'react';
import { KrooApiError } from '../../types/api';
import { KrooGeometricAccent } from '../brand/BrandAssets';
import { IconAlert, IconLock, IconRefresh } from '../icons/Icons';
import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';

export function SampleDataBanner({
  label = 'Sample prototype data · No live KROO database connected',
}: {
  label?: string;
}) {
  return (
    <Badge tone="neutral">
      <span
        className="w-1.5 h-1.5 rounded-full bg-[#e4562e] inline-block"
        aria-hidden="true"
      />
      {label}
    </Badge>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  rotation = 0,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  rotation?: 0 | 90 | 180 | 270;
}) {
  return (
    <Card variant="subtle" className="text-center py-10 px-6">
      <div className="flex flex-col items-center gap-3 max-w-[420px] mx-auto">
        <KrooGeometricAccent rotationDeg={rotation} size={72} />
        <h3 className="text-lg font-bold text-[#141214]">{title}</h3>
        <p className="text-sm text-[#534d4a]">{description}</p>
        {actionLabel && onAction && (
          <div className="mt-1.5">
            <Button variant="secondary" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}

export function ErrorState({
  error,
  onRetry,
  onSignIn,
  fallbackContent,
}: {
  error: unknown;
  onRetry?: () => void;
  onSignIn?: () => void;
  fallbackContent?: ReactNode;
}) {
  const apiError =
    error instanceof KrooApiError
      ? error
      : new KrooApiError(
          422,
          error instanceof Error ? error.message : 'Unable to load this view right now.',
        );

  const isAuth = apiError.status === 401;
  const isForbidden = apiError.status === 403;
  const isOffline = apiError.status === 503;

  const titleMap: Record<number, string> = {
    401: 'Sign in required',
    403: 'Access restricted',
    404: 'Nothing found here',
    422: 'Action could not be completed',
    503: 'Showing cached information',
  };

  return (
    <div className="flex flex-col gap-5">
      <Card variant={isOffline ? 'subtle' : 'tinted'} className="p-6">
        <div className="flex items-start gap-3.5 flex-wrap">
          <div
            className={`w-[38px] h-[38px] rounded-[10px] bg-white inline-flex items-center justify-center shrink-0 ${
              isOffline ? 'text-[#534d4a]' : 'text-[#a52517]'
            }`}
          >
            {isAuth || isForbidden ? <IconLock size={18} /> : <IconAlert size={18} />}
          </div>
          <div className="flex-1 min-w-[220px]">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-bold text-[#141214]">
                {titleMap[apiError.status] ?? 'Unable to load data'}
              </h3>
              <Badge tone={isOffline ? 'neutral' : 'umber'}>HTTP {apiError.status}</Badge>
            </div>
            <p className="text-sm text-[#534d4a] mt-1.5">{apiError.error}</p>
            <div className="flex gap-2.5 mt-3.5 flex-wrap">
              {isAuth && onSignIn && (
                <Button variant="primary" size="sm" onClick={onSignIn}>
                  Go to sign in
                </Button>
              )}
              {onRetry && (
                <Button
                  variant={isAuth ? 'secondary' : 'primary'}
                  size="sm"
                  leftIcon={<IconRefresh size={14} />}
                  onClick={onRetry}
                >
                  Try again
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
      {fallbackContent}
    </div>
  );
}
