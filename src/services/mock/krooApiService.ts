import {
  computePerksForPoints,
  KROO_EARNING_RULES,
  KROO_MAX_REDEEM_POINTS,
  KROO_SPEND_MATRIX,
  KROO_TIERS_TABLE,
} from '../../mocks/loyaltyRules';
import { getDatasetByEmail } from '../../mocks/mockStore';
import type { MockMemberDataset } from '../../mocks/seedData';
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
  type UnifiedActivityItem,
} from '../../types/api';
import { authService } from './authService';
import { getLabStateOverride, simulateNetworkDelay } from './mockControl';
import type { KrooApiService } from './types';

export function assertLabErrorOverride(lastSyncedAt?: string): void {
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
        "Couldn't reach KROO right now.",
        lastSyncedAt ?? '2026-12-13T10:42:00Z',
      );
    case 'error_offline_nocache':
      throw new KrooApiError(
        503,
        "Couldn't reach KROO right now. Check your connection and try again.",
      );
    default:
      break;
  }
}

function requireMemberSession(requestedEmail?: string): MockMemberDataset {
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

function buildUnifiedActivity(dataset: MockMemberDataset): UnifiedActivityItem[] {
  const items: UnifiedActivityItem[] = [];

  for (const ph of dataset.pointsHistory) {
    items.push({
      id: `act-${ph.id}`,
      at: ph.at,
      category: 'points',
      title: ph.label,
      subtitle: ph.note ?? (ph.kind === 'earned' ? 'Points earned' : 'Points spent'),
      branch: ph.branch,
      amountLabel: `${ph.points > 0 ? '+' : ''}${ph.points} pts`,
      amountTone: ph.kind === 'earned' ? 'success' : 'neutral',
    });
  }

  for (const vis of dataset.page.visits) {
    items.push({
      id: `act-${vis.id}`,
      at: vis.at,
      category: 'visit',
      title: `${vis.areaType} · ${vis.checkInType}`,
      subtitle: `${vis.durationLabel}${vis.discountApplied ? ` · ${vis.discountApplied}` : ''}`,
      branch: vis.branch,
      amountLabel: vis.pointsEarned > 0 ? `+${vis.pointsEarned} pts` : 'Checked in',
      amountTone: vis.pointsEarned > 0 ? 'success' : 'neutral',
    });
  }

  for (const cafe of dataset.page.cafeOrders) {
    items.push({
      id: `act-${cafe.id}`,
      at: cafe.at,
      category: 'cafe',
      title: `Café counter · ${cafe.items.join(', ')}`,
      subtitle:
        cafe.paidWithFreeDrinks > 0
          ? `Used ${cafe.paidWithFreeDrinks} free drink credit`
          : 'Counter purchase',
      branch: cafe.branch,
      amountLabel: cafe.totalEgp > 0 ? `${cafe.totalEgp} EGP` : '0 EGP (Credited)',
      amountTone: 'neutral',
    });
  }

  for (const inv of dataset.invoices) {
    items.push({
      id: `act-${inv.id}`,
      at: `${inv.issuedAt}T12:00:00Z`,
      category: 'invoice',
      title: `Invoice ${inv.invoiceNumber}`,
      subtitle: inv.lineItems[0]?.label ?? 'Membership statement',
      branch: inv.branch,
      amountLabel: `${inv.totalEgp.toLocaleString('en-US')} EGP · ${inv.status}`,
      amountTone:
        inv.status === 'paid'
          ? 'neutral'
          : inv.status === 'open'
            ? 'warning'
            : 'error',
    });
  }

  return items.sort(
    (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime(),
  );
}

export const krooApiService: KrooApiService = {
  async getMe(): Promise<MeResponse> {
    await simulateNetworkDelay(220);
    const dataset = requireMemberSession();
    assertLabErrorOverride(dataset.profile.lastSyncedAt);
    return structuredClone(dataset.me);
  },

  async getMemberProfile(email: string): Promise<MemberProfileResponse> {
    await simulateNetworkDelay(280);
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
    await simulateNetworkDelay(260);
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
    await simulateNetworkDelay(280);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return [];
    }

    return structuredClone(dataset.pointsHistory);
  },

  async getMemberPage(email: string): Promise<MemberPageResponse> {
    await simulateNetworkDelay(300);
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

  async getUnifiedActivity(email: string): Promise<UnifiedActivityItem[]> {
    await simulateNetworkDelay(280);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return [];
    }

    return buildUnifiedActivity(dataset);
  },

  async getBookings(email: string): Promise<BookingRecord[]> {
    await simulateNetworkDelay(280);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return [];
    }

    return structuredClone(dataset.bookings);
  },

  async getPayments(email: string): Promise<PaymentRecord[]> {
    await simulateNetworkDelay(260);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return [];
    }

    return structuredClone(dataset.payments);
  },

  async getInvoices(email: string): Promise<InvoiceRecord[]> {
    await simulateNetworkDelay(260);
    const dataset = requireMemberSession(email);
    assertLabErrorOverride(dataset.profile.lastSyncedAt);

    if (getLabStateOverride() === 'empty') {
      return [];
    }

    return structuredClone(dataset.invoices);
  },

  async getOpenBalance(email: string): Promise<OpenBalanceResponse> {
    await simulateNetworkDelay(240);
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
    await simulateNetworkDelay(360);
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
