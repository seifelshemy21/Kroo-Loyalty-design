import type { CafeCategory, CafeCategoryId } from '../../types/cafe';

export function CafeCategoryBar({
  categories,
  activeCategory,
  onChange,
}: {
  categories: CafeCategory[];
  activeCategory: CafeCategoryId;
  onChange: (next: CafeCategoryId) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Café categories"
      className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
    >
      {categories.map((cat) => {
        const active = cat.id === activeCategory;
        return (
          <button
            key={cat.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(cat.id)}
            className={[
              'min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap transition-colors shrink-0',
              active
                ? 'bg-surface-dark text-on-dark border-[#141214]'
                : 'bg-surface text-ink-secondary border-token-default hover:border-token-strong hover:text-ink',
            ].join(' ')}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
