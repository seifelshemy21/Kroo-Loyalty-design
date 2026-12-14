import { useCallback } from 'react';
import { useAuth } from '../context/authState';
import { krooApiService } from '../services/mock';
import {
  KrooApiError,
  type MemberProfileResponse,
  type PerkCode,
  type PointsHistoryItem,
  type PointsSummaryResponse,
  type RedeemPointsResponse,
} from '../types/api';
import { useAsyncData } from './useAsyncData';

export interface RewardsDataPayload {
  profile: MemberProfileResponse;
  points: PointsSummaryResponse;
  history: PointsHistoryItem[];
}

export function useRewardsData() {
  const { sessionEmail, dataVersion, bumpDataVersion } = useAuth();

  const asyncState = useAsyncData<RewardsDataPayload>(
    async () => {
      if (!sessionEmail) {
        throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
      }
      const [profile, points, history] = await Promise.all([
        krooApiService.getMemberProfile(sessionEmail),
        krooApiService.getMemberPoints(sessionEmail),
        krooApiService.getPointsHistory(sessionEmail),
      ]);
      return { profile, points, history };
    },
    [sessionEmail, dataVersion],
    `rewards:${sessionEmail ?? 'anon'}`,
  );

  const previewRedemption = useCallback(
    async (perk: PerkCode): Promise<RedeemPointsResponse> => {
      if (!sessionEmail) {
        throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
      }
      return krooApiService.redeemPoints({
        email: sessionEmail,
        perk,
        preview: true,
      });
    },
    [sessionEmail],
  );

  const confirmRedemption = useCallback(
    async (perk: PerkCode): Promise<RedeemPointsResponse> => {
      if (!sessionEmail) {
        throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
      }
      const res = await krooApiService.redeemPoints({
        email: sessionEmail,
        perk,
        preview: false,
      });
      bumpDataVersion();
      return res;
    },
    [bumpDataVersion, sessionEmail],
  );

  return {
    ...asyncState,
    previewRedemption,
    confirmRedemption,
  };
}
