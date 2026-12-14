import { IconChevronRight } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { formatCurrencyEgp } from '../../lib/formatters';
import { Link } from '../../lib/router';
import type { CafeProduct } from '../../types/cafe';
import { CafeIllustration } from './CafeIllustration';

export function CafeProductCard({ product }: { product: CafeProduct }) {
  return (
    <Link
      to={`/cafe/product/${encodeURIComponent(product.id)}`}
      aria-label={`${product.name}, ${formatCurrencyEgp(product.priceEgp)}`}
      className={[
        'group flex flex-col justify-between gap-2 rounded-[16px] bg-surface border border-token-subtle shadow-token-xs',
        'p-2.5 sm:p-3 min-w-0 hover:border-token-strong hover:shadow-token-sm transition',
        !product.available ? 'opacity-80' : '',
      ].join(' ')}
    >
      <div className="flex flex-col gap-2 min-w-0">
        <div className="relative">
          <CafeIllustration
            type={product.illustrationType}
            tone={product.tone}
            size="card"
          />
          {!product.available && (
            <div className="absolute top-1.5 left-1.5">
              <Badge tone="neutral" className="text-[10px] px-2 py-0.5 bg-surface/95">
                Unavailable
              </Badge>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h2 className="text-[13px] sm:text-sm font-bold text-ink leading-snug line-clamp-1 group-hover:text-accent transition-colors">
            {product.name}
          </h2>
          <p className="text-[11px] sm:text-xs text-ink-secondary leading-snug mt-0.5 line-clamp-2">
            {product.shortDescription}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-token-subtle min-w-0">
        <span className="text-xs sm:text-sm font-extrabold text-ink tabular-nums truncate">
          {formatCurrencyEgp(product.priceEgp)}
        </span>
        <IconChevronRight size={14} className="text-accent shrink-0" />
      </div>
    </Link>
  );
}
