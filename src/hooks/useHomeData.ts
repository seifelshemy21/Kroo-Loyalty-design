import { useAuth } from '../context/authState';
import { krooApiService } from '../services/mock';
import {
  KrooApiError,
  type BookingRecord,
  type MemberProfileResponse,
  type PointsSummaryResponse,
  type UnifiedActivityItem,
} from '../types/api';
import { useAsyncData } from './useAsyncData';

export interface HomeDataPayload {
  profile: MemberProfileResponse;
  points: PointsSummaryResponse;
  activity: UnifiedActivityItem[];
  upcomingBookingsCount: number;
  bookings: BookingRecord[];
}

export function useHomeData() {
  const { sessionEmail, dataVersion } = useAuth();

  return useAsyncData<HomeDataPayload>(
    async () => {
      if (!sessionEmail) {
        throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
      }
      const [profile, points, activity, bookings] = await Promise.all([
        krooApiService.getMemberProfile(sessionEmail),
        krooApiService.getMemberPoints(sessionEmail),
        krooApiService.getUnifiedActivity(sessionEmail),
        krooApiService.getBookings(sessionEmail),
      ]);

      return {
        profile,
        points,
        activity,
        bookings,
        upcomingBookingsCount: bookings.filter((b) => b.status === 'confirmed').length,
      };
    },
    [sessionEmail, dataVersion],
    `home:${sessionEmail ?? 'anon'}`,
  );
}
