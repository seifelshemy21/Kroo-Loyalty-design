import { useAuth } from '../context/authState';
import { cafeService } from '../services/mock';
import type { CafeCategory, CafeCategoryId, CafeProduct } from '../types/cafe';
import { useAsyncData } from './useAsyncData';

export interface CafeMenuPayload {
  categories: CafeCategory[];
  products: CafeProduct[];
}

export function useCafeMenu(category: CafeCategoryId, search: string) {
  const { dataVersion } = useAuth();

  return useAsyncData<CafeMenuPayload>(
    async () => {
      const [categories, products] = await Promise.all([
        cafeService.getCategories(),
        cafeService.getProducts({ category, search }),
      ]);
      return { categories, products };
    },
    [category, search, dataVersion],
    `cafe-menu:${category}:${search}`,
  );
}

export function useCafeProduct(productId: string | null) {
  const { dataVersion } = useAuth();

  return useAsyncData<CafeProduct>(
    async () => {
      if (!productId) {
        throw new Error('Café product identifier is missing.');
      }
      return cafeService.getProductById(productId);
    },
    [productId, dataVersion],
    `cafe-product:${productId ?? 'none'}`,
  );
}
