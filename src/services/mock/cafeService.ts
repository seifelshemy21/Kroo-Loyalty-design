import {
  ILLUSTRATIVE_CAFE_CATEGORIES,
  ILLUSTRATIVE_CAFE_PRODUCTS,
} from '../../mocks/cafeData';
import { KrooApiError } from '../../types/api';
import type { CafeCategory, CafeMenuQuery, CafeProduct } from '../../types/cafe';
import { assertLabErrorOverride } from './krooApiService';
import { getLabStateOverride, simulateNetworkDelay } from './mockControl';
import type { CafeService } from './types';

export const cafeService: CafeService = {
  async getCategories(): Promise<CafeCategory[]> {
    await simulateNetworkDelay(160);
    assertLabErrorOverride();
    if (getLabStateOverride() === 'empty') {
      return [{ id: 'all', label: 'All' }];
    }
    return structuredClone(ILLUSTRATIVE_CAFE_CATEGORIES);
  },

  async getProducts(query?: CafeMenuQuery): Promise<CafeProduct[]> {
    await simulateNetworkDelay(220);
    assertLabErrorOverride();
    if (getLabStateOverride() === 'empty') {
      return [];
    }

    const category = query?.category ?? 'all';
    const search = (query?.search ?? '').trim().toLowerCase();

    return structuredClone(
      ILLUSTRATIVE_CAFE_PRODUCTS.filter((item) => {
        if (category !== 'all' && item.category !== category) return false;
        if (search) {
          const hay = `${item.name} ${item.shortDescription} ${item.categoryLabel}`.toLowerCase();
          if (!hay.includes(search)) return false;
        }
        return true;
      }),
    );
  },

  async getProductById(id: string): Promise<CafeProduct> {
    await simulateNetworkDelay(180);
    assertLabErrorOverride();
    if (getLabStateOverride() === 'empty') {
      throw new KrooApiError(404, 'Café menu item not found.');
    }
    const found = ILLUSTRATIVE_CAFE_PRODUCTS.find((p) => p.id === id);
    if (!found) {
      throw new KrooApiError(404, 'Café menu item not found.');
    }
    return structuredClone(found);
  },
};
