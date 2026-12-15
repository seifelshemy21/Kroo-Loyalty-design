import { KrooSymbol } from '../../components/brand/BrandAssets';
import { IconSearch } from '../../components/icons/Icons';
import { AppShell } from '../../components/layout/AppShell';
import { Input } from '../../components/ui/Input';
import { CafeMenuSkeleton } from '../../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../../components/ui/StateViews';
import { useLab } from '../../context/labState';
import { useCafeMenu } from '../../hooks/useCafeMenu';
import { useViewportClasses } from '../../lib/responsive';
import { useNavigate, useSearchParams } from '../../lib/routerState';
import type { CafeCategory, CafeCategoryId, CafeProduct } from '../../types/cafe';
import { CafeCategoryBar } from './CafeCategoryBar';
import { CafeProductCard } from './CafeProductCard';

const VALID_CATEGORIES = new Set<CafeCategoryId>([
  'all',
  'hot-coffee',
  'cold-coffee',
  'tea',
  'fresh-drinks',
  'bakery',
  'snacks',
]);

function CafeMenuGrid({
  categories,
  products,
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onClearSearch,
  onClearAll,
}: {
  categories: CafeCategory[];
  products: CafeProduct[];
  activeCategory: CafeCategoryId;
  searchQuery: string;
  onCategoryChange: (next: CafeCategoryId) => void;
  onSearchChange: (next: string) => void;
  onClearSearch: () => void;
  onClearAll: () => void;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const trimmedSearch = searchQuery.trim();
  const activeCategoryLabel =
    categories.find((c) => c.id === activeCategory)?.label ?? 'All';
  const isFiltered = activeCategory !== 'all' || trimmedSearch.length > 0;
  const isCatalogEmpty =
    categories.length <= 1 && products.length === 0 && !isFiltered;

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full sm:max-w-[320px]">
        <Input
          label="Search café menu"
          hideLabel
          placeholder="Search drinks, pastry, snacks"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onClear={onClearSearch}
          clearLabel="Clear café search"
          leftIcon={<IconSearch size={15} />}
        />
      </div>

      <CafeCategoryBar
        categories={categories}
        activeCategory={activeCategory}
        onChange={onCategoryChange}
      />

      {isFiltered && (
        <div
          aria-live="polite"
          className="flex items-center justify-between gap-2 text-xs text-ink-muted tabular-nums"
        >
          <span>
            {products.length} {products.length === 1 ? 'item' : 'items'}
            {activeCategory !== 'all' ? ` in ${activeCategoryLabel}` : ''}
            {trimmedSearch ? ` matching "${trimmedSearch}"` : ''}
          </span>
          <button
            type="button"
            onClick={onClearAll}
            className="text-accent font-semibold hover:underline min-h-[32px] px-1"
          >
            Reset
          </button>
        </div>
      )}

      {products.length === 0 ? (
        isCatalogEmpty ? (
          <EmptyState
            title="No café items available"
            description="Sample café menu items are currently unavailable."
            rotation={270}
          />
        ) : trimmedSearch && activeCategory !== 'all' ? (
          <EmptyState
            title={`No matches in ${activeCategoryLabel}`}
            description={`No menu items match "${trimmedSearch}" in ${activeCategoryLabel}.`}
            actionLabel="Search all categories"
            onAction={() => onCategoryChange('all')}
            secondaryActionLabel="Clear search"
            onSecondaryAction={onClearSearch}
            rotation={270}
          />
        ) : (
          <EmptyState
            title="No matching items"
            description={
              trimmedSearch
                ? `No menu items match "${trimmedSearch}". Try another keyword or browse all categories.`
                : 'No items are listed in this category right now.'
            }
            actionLabel={trimmedSearch ? 'Clear search' : 'Show all items'}
            onAction={trimmedSearch ? onClearSearch : onClearAll}
            rotation={270}
          />
        )
      ) : (
        <>
          <div className={vp.cafeGrid} data-testid="cafe-product-grid">
            {products.map((product) => (
              <CafeProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 pt-1 text-xs text-ink-muted">
            <KrooSymbol variant="terracotta" size={16} className="shrink-0" />
            <span>Sample digital menu · Order at the KROO café counter.</span>
          </div>
        </>
      )}
    </div>
  );
}

export function CafeMenuScreen() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCat = searchParams.get('category') as CafeCategoryId | null;
  const activeCategory: CafeCategoryId =
    rawCat && VALID_CATEGORIES.has(rawCat) ? rawCat : 'all';
  const searchQuery = searchParams.get('q') ?? '';

  const { data, cachedData, loading, error, reload } = useCafeMenu(
    activeCategory,
    searchQuery,
  );

  const handleCategoryChange = (next: CafeCategoryId) => {
    setSearchParams({ category: next === 'all' ? null : next });
  };

  const handleSearchChange = (next: string) => {
    setSearchParams({ q: next.trim() ? next : null }, { replace: true });
  };

  const handleClearSearch = () => {
    setSearchParams({ q: null }, { replace: true });
  };

  const handleClearAll = () => {
    setSearchParams({ category: null, q: null });
  };

  return (
    <AppShell title="Café" subtitle="Explore the KROO café menu.">
      {loading && <CafeMenuSkeleton />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('/auth')}
          fallbackContent={
            cachedData ? (
              <CafeMenuGrid
                categories={cachedData.categories}
                products={cachedData.products}
                activeCategory={activeCategory}
                searchQuery={searchQuery}
                onCategoryChange={handleCategoryChange}
                onSearchChange={handleSearchChange}
                onClearSearch={handleClearSearch}
                onClearAll={handleClearAll}
              />
            ) : undefined
          }
        />
      )}

      {!loading && !error && data && (
        <CafeMenuGrid
          categories={data.categories}
          products={data.products}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={handleCategoryChange}
          onSearchChange={handleSearchChange}
          onClearSearch={handleClearSearch}
          onClearAll={handleClearAll}
        />
      )}
    </AppShell>
  );
}
