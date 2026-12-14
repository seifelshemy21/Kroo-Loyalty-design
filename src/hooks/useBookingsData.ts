import { useAuth } from '../context/authState';
import { krooApiService } from '../services/mock';
import { KrooApiError, type BookingRecord } from '../types/api';
import { useAsyncData } from './useAsyncData';

export function useBookingsData() {
  const { sessionEmail, dataVersion } = useAuth();

  return useAsyncData<BookingRecord[]>(
    () => {
      if (!sessionEmail) {
        throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
      }
      return krooApiService.getBookings(sessionEmail);
    },
    [sessionEmail, dataVersion],
    `bookings:${sessionEmail ?? 'anon'}`,
  );
}
