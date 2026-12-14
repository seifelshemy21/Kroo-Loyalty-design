import { IconSearch } from '../../components/icons/Icons';
import { AppShell } from '../../components/layout/AppShell';
import { Badge } from '../../components/ui/Badge';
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
  onClearAll,
}: {
  categories: CafeCategory[];
  products: CafeProduct[];
  activeCategory: CafeCategoryId;
  searchQuery: string;
  onCategoryChange: (next: CafeCategoryId) => void;
  onSearchChange: (next: string) => void;
  onClearAll: () => void;
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="w-full sm:max-w-[300px]">
          <Input
            label="Search café menu"
            hideLabel
            placeholder="Search coffee, tea, or bakery"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange('')}
            clearLabel="Clear café search"
            leftIcon={<IconSearch size={15} />}
          />
        </div>
        <Badge tone="neutral">Illustrative read-only menu</Badge>
      </div>

      <CafeCategoryBar
        categories={categories}
        activeCategory={activeCategory}
        onChange={onCategoryChange}
      />

      {products.length === 0 ? (
        <EmptyState
          title="No menu items match"
          description="Try another category or clear your search term to view all KROO café items."
          actionLabel="Show all items"
          onAction={onClearAll}
          rotation={270}
        />
      ) : (
        <div className={vp.cafeGrid} data-testid="cafe-product-grid">
          {products.map((product) => (
            <CafeProductCard key={product.id} product={product} />
          ))}
        </div>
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
          onClearAll={handleClearAll}
        />
      )}
    </AppShell>
  );
}
