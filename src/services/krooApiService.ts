import {
  computePerksForPoints,
  KROO_EARNING_RULES,
  KROO_MAX_REDEEM_POINTS,
  KROO_SPEND_MATRIX,
  KROO_TIERS_TABLE,
} from '../mocks/loyaltyRules';
import { getDatasetByEmail } from '../mocks/mockStore';
import {
  KrooApiError,
  type BookingRecord,
  type InvoiceRecord,
  type MeResponse,
  type MemberPageResponse,
  type MemberProfileResponse,
  type OpenBalanceResponse,
  type PaymentRecord,
  type PointsHistoryItem,
  type PointsSummaryResponse,
  type RedeemPointsRequest,
  type RedeemPointsResponse,
} from '../types/api';
import { authService } from './authService';
import { getLabStateOverride, simulateNetworkDelay } from './mockControl';
import type { KrooApiService } from './types';

function assertLabErrorOverride(lastSyncedAt?: string): void {
  const override = getLabStateOverride();
  switch (override) {
    case 'error_401':
      throw new KrooApiError(
        401,
        'Your session expired or this email is not linked to a KROO membership.',
      );
    case 'error_403':
      throw new KrooApiError(
        403,
        'You can only view your own KROO member records.',
      );
    case 'error_404':
      throw new KrooApiError(
        404,
        'No records were found for this member view.',
      );
    case 'error_422':
      throw new KrooApiError(
        422,
        'This request cannot be completed right now. Check your available points or try again.',
      );
    case 'error_offline':
      throw new KrooApiError(
        503,
        `Couldn't reach KROO right now. Showing your last synced data from ${lastSyncedAt ? '10:42' : 'earlier today'}.`,
        lastSyncedAt ?? '10:42',
      );
    default:
      break;
  }
}

function requireMemberSession(requestedEmail?: string) {
  const session = authService.getSession();
  if (!session) {
    throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
  }

  const dataset = getDatasetByEmail(session.email);
  if (!dataset) {
    throw new KrooApiError(
      401,
      "We couldn't find a KROO membership with this email. Use the email you registered with at the front desk.",
    );
  }

  if (
    requestedEmail &&
    requestedEmail.trim().toLowerCase() !== session.email.trim().toLowerCase()
  ) {
    throw new KrooApiError(
      403,
      'Access denied. Members can only query their own email records.',
    );
  }

  return dataset;
}

export const krooApiService: KrooApiService = {
  async getMe(): Promise<MeResponse> {
    await simulateNetworkDelay(260);
    const dataset = requireMemberSession();
    assertLabErrorOverride(dataset.profile.lastSyncedAt);
    return structuredClone(dataset.me);
  },

  async getMemberProfile(email: string): Promise<MemberProfileResponse> {
    await simulateNetworkDelay(340);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return {
        ...structuredClone(dataset.profile),
        points: 0,
        freeDrinksCredit: 0,
        freeHoursCredit: 0,
        activePlans: [],
        hourPackages: [],
        openBalance: 0,
        tier: {
          ...dataset.profile.tier,
          tierName: 'Visitor',
          nextTier: 'Resident',
          pointsRemaining: 30,
          pointsEarnedInWindow: 0,
          targetPointsForNextTier: 30,
          activeDaysInWindow: 0,
          requiredActiveDaysForNextTier: 4,
          windowDays: 90,
          publicAreaDiscountPercent: 0,
          roomsDiscountPercent: 0,
          perksSummary: [],
        },
      };
    }

    return structuredClone(dataset.profile);
  },

  async getMemberPoints(email: string): Promise<PointsSummaryResponse> {
    await simulateNetworkDelay(320);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    const availablePoints =
      getLabStateOverride() === 'empty' ? 0 : dataset.profile.points;
    const { spend, perks } = computePerksForPoints(availablePoints);

    return {
      availablePoints,
      spend,
      maxSpend: KROO_MAX_REDEEM_POINTS,
      perks,
      earningRules: KROO_EARNING_RULES,
      tiersTable: KROO_TIERS_TABLE,
      spendMatrix: KROO_SPEND_MATRIX,
      lastSyncedAt: dataset.profile.lastSyncedAt,
    };
  },

  async getPointsHistory(email: string): Promise<PointsHistoryItem[]> {
    await simulateNetworkDelay(360);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return [];
    }

    return structuredClone(dataset.pointsHistory);
  },

  async getMemberPage(email: string): Promise<MemberPageResponse> {
    await simulateNetworkDelay(380);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return { visits: [], cafeOrders: [], invoices: [] };
    }

    return {
      visits: structuredClone(dataset.page.visits),
      cafeOrders: structuredClone(dataset.page.cafeOrders),
      invoices: structuredClone(dataset.invoices),
    };
  },

  async getBookings(email: string): Promise<BookingRecord[]> {
    await simulateNetworkDelay(360);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return [];
    }

    return structuredClone(dataset.bookings);
  },

  async getPayments(email: string): Promise<PaymentRecord[]> {
    await simulateNetworkDelay(340);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return [];
    }

    return structuredClone(dataset.payments);
  },

  async getInvoices(email: string): Promise<InvoiceRecord[]> {
    await simulateNetworkDelay(340);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return [];
    }

    return structuredClone(dataset.invoices);
  },

  async getOpenBalance(email: string): Promise<OpenBalanceResponse> {
    await simulateNetworkDelay(280);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return {
        openBalance: 0,
        currency: 'EGP',
        unpaidInvoicesCount: 0,
        nextDueAt: null,
        lastSyncedAt: dataset.profile.lastSyncedAt,
      };
    }

    const openInvoices = dataset.invoices.filter((inv) => inv.status !== 'paid');
    const nextDue = openInvoices.length > 0 ? openInvoices[0].dueAt : null;

    return {
      openBalance: dataset.profile.openBalance,
      currency: 'EGP',
      unpaidInvoicesCount: openInvoices.length,
      nextDueAt: nextDue,
      lastSyncedAt: dataset.profile.lastSyncedAt,
    };
  },

  async redeemPoints(request: RedeemPointsRequest): Promise<RedeemPointsResponse> {
    await simulateNetworkDelay(420);
    const dataset = requireMemberSession(request.email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty' || dataset.profile.points <= 0) {
      throw new KrooApiError(
        422,
        'You have 0 points available to spend. Earn points with a Daily Plus check-in or member referral.',
      );
    }

    const { spend, perks } = computePerksForPoints(dataset.profile.points);
    const chosen = perks.find((p) => p.perk === request.perk);

    if (!chosen) {
      throw new KrooApiError(422, 'Unknown reward perk selected.');
    }

    if (!chosen.eligible) {
      throw new KrooApiError(
        422,
        chosen.ineligibleReason ?? 'This reward is not available for your current points balance.',
      );
    }

    if (chosen.redeemChannel === 'front_desk' && (!request.table || !request.recordId)) {
      if (!request.preview) {
        throw new KrooApiError(
          422,
          'Public Area and Room Hours discounts must be linked to an active visit at the front desk.',
        );
      }
    }

    const pointsLeft = dataset.profile.points - spend;
    const drinksAdded = chosen.perk === 'All Drinks' ? (chosen.numericValue ?? 0) : 0;
    const hoursAdded = chosen.perk === 'Free Hours' ? (chosen.numericValue ?? 0) : 0;

    if (request.preview) {
      return {
        perk: chosen.perk,
        preview: true,
        pointsSpent: spend,
        freeDrinksAdded: drinksAdded || undefined,
        freeHoursAdded: hoursAdded || undefined,
        freeDrinksCredit: dataset.profile.freeDrinksCredit + drinksAdded,
        freeHoursCredit: dataset.profile.freeHoursCredit + hoursAdded,
        pointsLeft,
        valueLabel: chosen.valueLabel,
      };
    }

    // Apply live state mutation for in-app credit redemptions
    dataset.profile.points = pointsLeft;
    dataset.profile.freeDrinksCredit += drinksAdded;
    dataset.profile.freeHoursCredit += hoursAdded;
    dataset.profile.lastSyncedAt = new Date().toISOString();

    const txId = `RDM-${Math.floor(10000 + Math.random() * 89999)}`;
    const nowIso = new Date().toISOString();

    const historyItem: PointsHistoryItem = {
      id: `ph-${Date.now()}`,
      at: nowIso,
      kind: 'spent',
      type: chosen.perk === 'All Drinks' ? 'drinks' : 'hours',
      points: -spend,
      label: `Redeemed: ${chosen.perk} (${chosen.valueLabel})`,
      branch: dataset.profile.branchName,
    };
    dataset.pointsHistory.unshift(historyItem);

    return {
      perk: chosen.perk,
      preview: false,
      pointsSpent: spend,
      freeDrinksAdded: drinksAdded || undefined,
      freeHoursAdded: hoursAdded || undefined,
      freeDrinksCredit: dataset.profile.freeDrinksCredit,
      freeHoursCredit: dataset.profile.freeHoursCredit,
      pointsLeft: dataset.profile.points,
      valueLabel: chosen.valueLabel,
      transactionId: txId,
      redeemedAt: nowIso,
    };
  },
};
