import { IconArrowLeft, IconCoffee } from '../../components/icons/Icons';
import { AppShell } from '../../components/layout/AppShell';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { CafeProductSkeleton } from '../../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../../components/ui/StateViews';
import { useCafeProduct } from '../../hooks/useCafeMenu';
import { formatCurrencyEgp } from '../../lib/formatters';
import { Link } from '../../lib/router';
import { useNavigate } from '../../lib/routerState';
import type { CafeProduct } from '../../types/cafe';
import { CafeIllustration } from './CafeIllustration';

function ProductDetailContent({ product }: { product: CafeProduct }) {
  return (
    <Card variant="elevated" className="p-5 sm:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <CafeIllustration
          type={product.illustrationType}
          tone={product.tone}
          size="detail"
        />

        <div className="flex flex-col gap-4 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge tone="neutral">{product.categoryLabel}</Badge>
            <Badge tone={product.available ? 'moss' : 'umber'}>
              {product.available ? 'Available today' : 'Currently unavailable'}
            </Badge>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-ink leading-tight">
              {product.name}
            </h2>
            <div className="text-lg font-extrabold text-accent tabular-nums mt-1">
              {formatCurrencyEgp(product.priceEgp)}
            </div>
          </div>

          <p className="text-sm text-ink-secondary leading-relaxed">
            {product.fullDescription}
          </p>

          {product.variations && product.variations.length > 0 && (
            <div className="pt-3 border-t border-token-subtle">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                Available sizes
              </h3>
              <ul className="flex flex-col gap-1.5 text-sm">
                {product.variations.map((v) => (
                  <li
                    key={v.label}
                    className="flex items-center justify-between gap-3 py-1.5 px-3 rounded-[10px] bg-surface-subtle border border-token-subtle"
                  >
                    <span className="text-ink-secondary">{v.label}</span>
                    <strong className="text-ink tabular-nums">
                      {formatCurrencyEgp(v.priceEgp)}
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.ingredients && product.ingredients.length > 0 && (
            <div className="pt-3 border-t border-token-subtle">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                Ingredients
              </h3>
              <p className="text-sm text-ink-secondary">
                {product.ingredients.join(' · ')}
              </p>
            </div>
          )}

          {product.dietaryTags && product.dietaryTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {product.dietaryTags.map((tag) => (
                <Badge key={tag} tone="terracotta">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <p className="pt-3 border-t border-token-subtle flex items-center gap-2 text-xs text-ink-muted">
            <IconCoffee size={14} className="shrink-0" />
            <span>Available to order in person at the KROO café counter.</span>
          </p>
        </div>
      </div>
    </Card>
  );
}

export function CafeProductDetailScreen({ productId }: { productId: string }) {
  const navigate = useNavigate();
  const { data, cachedData, loading, error, reload } = useCafeProduct(productId);

  const pageTitle = data?.name ?? cachedData?.name ?? 'Café Item';

  return (
    <AppShell title={pageTitle} subtitle="KROO Café digital menu item">
      <div className="mb-4">
        <Link
          to="/cafe"
          className="inline-flex items-center gap-1.5 min-h-[38px] text-xs font-semibold text-accent hover:underline"
        >
          <IconArrowLeft size={14} />
          <span>Back to Café menu</span>
        </Link>
      </div>

      {loading && <CafeProductSkeleton />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('/auth')}
          fallbackContent={
            cachedData ? <ProductDetailContent product={cachedData} /> : undefined
          }
        />
      )}

      {!loading && !error && !data && (
        <EmptyState
          title="Menu item not found"
          description="This item is no longer listed on the sample café menu."
          actionLabel="Back to Café menu"
          onAction={() => navigate('/cafe')}
        />
      )}

      {!loading && !error && data && <ProductDetailContent product={data} />}
    </AppShell>
  );
}
