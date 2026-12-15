import { KrooPatternOverlay, KrooSymbol } from '../../components/brand/BrandAssets';
import { IconArrowLeft } from '../../components/icons/Icons';
import { AppShell } from '../../components/layout/AppShell';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { CafeProductSkeleton } from '../../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../../components/ui/StateViews';
import { useLab } from '../../context/labState';
import { useCafeProduct } from '../../hooks/useCafeMenu';
import { formatCurrencyEgp } from '../../lib/formatters';
import { useViewportClasses } from '../../lib/responsive';
import { Link } from '../../lib/router';
import { useLocation, useNavigate } from '../../lib/routerState';
import type { CafeProduct } from '../../types/cafe';
import { CafeIllustration } from './CafeIllustration';

function ProductDetailContent({ product }: { product: CafeProduct }) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  return (
    <Card variant="elevated" padding="lg">
      <KrooPatternOverlay variant="open" opacity={0.05} />
      <div className={`relative ${vp.detailGrid}`}>
        <CafeIllustration
          type={product.illustrationType}
          tone={product.tone}
          size="detail"
        />

        <div className="flex flex-col gap-4 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge tone="neutral">{product.categoryLabel}</Badge>
            <Badge tone={product.available ? 'success' : 'neutral'}>
              {product.available ? 'Available today' : 'Currently unavailable'}
            </Badge>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-ink leading-tight">
              {product.name}
            </h2>
            <div className="text-lg font-bold text-accent tabular-nums mt-1">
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
                    className="flex items-center justify-between gap-3 py-1.5 px-3 rounded-token-md bg-surface-subtle border border-token-subtle"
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
                <Badge key={tag} tone="neutral">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <p className="pt-3 border-t border-token-subtle flex items-center gap-2 text-xs text-ink-muted">
            <KrooSymbol variant="terracotta" size={16} className="shrink-0" />
            <span>Order at the KROO café counter.</span>
          </p>
        </div>
      </div>
    </Card>
  );
}

export function CafeProductDetailScreen({ productId }: { productId: string }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const { data, cachedData, loading, error, reload } = useCafeProduct(productId);

  const backToMenuPath = `/cafe${search}`;
  const pageTitle = data?.name ?? cachedData?.name ?? 'Café Item';

  return (
    <AppShell title={pageTitle}>
      <div className="mb-4">
        <Link
          to={backToMenuPath}
          className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-accent hover:underline"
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
          onAction={() => navigate(backToMenuPath)}
        />
      )}

      {!loading && !error && data && <ProductDetailContent product={data} />}
    </AppShell>
  );
}
