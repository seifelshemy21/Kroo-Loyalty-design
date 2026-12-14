import { FilterPills } from '../../components/ui/SegmentedControl';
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
    <FilterPills
      scrollable
      ariaLabel="Café categories"
      value={activeCategory}
      onChange={onChange}
      options={categories.map((cat) => ({
        value: cat.id,
        label: cat.label,
      }))}
    />
  );
}
