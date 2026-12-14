import { useAuth } from '../context/authState';
import { krooApiService } from '../services/mock';
import { KrooApiError, type UnifiedActivityItem } from '../types/api';
import { useAsyncData } from './useAsyncData';

export function useActivityData() {
  const { sessionEmail, dataVersion } = useAuth();

  return useAsyncData<UnifiedActivityItem[]>(
    () => {
      if (!sessionEmail) {
        throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
      }
      return krooApiService.getUnifiedActivity(sessionEmail);
    },
    [sessionEmail, dataVersion],
    `activity:${sessionEmail ?? 'anon'}`,
  );
}
