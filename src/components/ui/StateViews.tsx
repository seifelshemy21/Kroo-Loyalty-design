import type { ReactNode } from 'react';
import { formatDateTime } from '../../lib/formatters';
import { KrooApiError } from '../../types/api';
import { KrooPatternOverlay, KrooSymbol } from '../brand/BrandAssets';
import { IconAlert, IconLock, IconRefresh, IconWifiOff } from '../icons/Icons';
import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';

export function SampleDataBanner({
  label = 'Sample prototype · No live API connected',
}: {
  label?: string;
}) {
  return (
    <Badge tone="neutral">
      <span
        className="w-1.5 h-1.5 rounded-full bg-accent-primary inline-block"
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
  secondaryActionLabel,
  onSecondaryAction,
  rotation = 0,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  rotation?: 0 | 90 | 180 | 270;
}) {
  return (
    <Card variant="subtle" data-rotation={rotation} className="text-center py-10 px-5 sm:px-6">
      <KrooPatternOverlay variant="open" opacity={0.06} />
      <div className="relative flex flex-col items-center gap-3 max-w-[420px] mx-auto">
        <span className="w-14 h-14 rounded-token-lg bg-surface border border-token-subtle shadow-token-xs inline-flex items-center justify-center">
          <KrooSymbol variant="terracotta" size={32} />
        </span>
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        <p className="text-sm text-ink-secondary">{description}</p>
        {(actionLabel && onAction) || (secondaryActionLabel && onSecondaryAction) ? (
          <div className="mt-1.5 flex items-center justify-center gap-2.5 flex-wrap">
            {actionLabel && onAction && (
              <Button variant="secondary" size="sm" onClick={onAction}>
                {actionLabel}
              </Button>
            )}
            {secondaryActionLabel && onSecondaryAction && (
              <Button variant="ghost" size="sm" onClick={onSecondaryAction}>
                {secondaryActionLabel}
              </Button>
            )}
          </div>
        ) : null}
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
  const hasRenderedCache = Boolean(fallbackContent);

  const title = isOffline
    ? hasRenderedCache
      ? 'Offline — showing last synced data'
      : 'Unable to reach KROO right now'
    : isAuth
      ? 'Sign in required'
      : isForbidden
        ? 'Access restricted'
        : apiError.status === 404
          ? 'Nothing found here'
          : 'Action could not be completed';

  const message =
    isOffline && hasRenderedCache && apiError.cachedAt
      ? `Couldn't refresh live data. Displaying saved snapshot from ${formatDateTime(apiError.cachedAt)}.`
      : isOffline && !hasRenderedCache
        ? 'You appear to be offline and no local snapshot is available for this view. Check your connection and try again.'
        : apiError.error;

  const statusBadgeLabel = isOffline
    ? 'Offline'
    : isAuth
      ? 'Sign in required'
      : isForbidden
        ? 'Restricted'
        : apiError.status === 404
          ? 'Not found'
          : 'Unable to complete';

  return (
    <div className="flex flex-col gap-5" role="region" aria-label="Status notice">
      <Card
        variant="default"
        padding="lg"
        className={isOffline ? '' : 'border-status-error-border'}
      >
        <div className="flex items-start gap-3.5 flex-wrap">
          <div
            className={`w-10 h-10 rounded-token-md inline-flex items-center justify-center shrink-0 ${
              isOffline
                ? 'bg-surface-muted text-ink-secondary'
                : 'bg-status-error-bg text-status-error-text'
            }`}
          >
            {isAuth || isForbidden ? (
              <IconLock size={18} />
            ) : isOffline ? (
              <IconWifiOff size={18} />
            ) : (
              <IconAlert size={18} />
            )}
          </div>
          <div className="flex-1 min-w-[200px]">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-bold text-ink">{title}</h2>
              <Badge tone={isOffline ? 'neutral' : 'error'}>{statusBadgeLabel}</Badge>
            </div>
            <p className="text-sm text-ink-secondary mt-1.5">{message}</p>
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
