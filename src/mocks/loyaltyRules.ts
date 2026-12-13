import type {
  EarningRules,
  PointsPerkOption,
  SpendMatrixRow,
  TierDefinition,
} from '../types/api';

export const KROO_MAX_REDEEM_POINTS = 10;

export const KROO_EARNING_RULES: EarningRules = {
  dailyPlusCheckin: 2,
  referralGiver: 2,
  referralReceiver: 2,
};

export const KROO_TIERS_TABLE: TierDefinition[] = [
  {
    tierName: 'Visitor',
    minPoints: null,
    minActiveDays: null,
    windowDays: null,
    publicAreaDiscountPercent: 0,
    roomsDiscountPercent: 0,
    accentColorToken: '--kroo-stone',
  },
  {
    tierName: 'Resident',
    minPoints: 30,
    minActiveDays: 4,
    windowDays: 90,
    publicAreaDiscountPercent: 10,
    roomsDiscountPercent: 10,
    accentColorToken: '--kroo-apricot',
  },
  {
    tierName: 'Collaborator',
    minPoints: 60,
    minActiveDays: 8,
    windowDays: 60,
    publicAreaDiscountPercent: 20,
    roomsDiscountPercent: 20,
    accentColorToken: '--kroo-moss',
  },
  {
    tierName: 'Visionary',
    minPoints: 120,
    minActiveDays: 12,
    windowDays: 60,
    publicAreaDiscountPercent: 30,
    roomsDiscountPercent: 30,
    accentColorToken: '--kroo-mineral',
  },
];

interface SpendRuleEntry {
  publicAreaPercent: number;
  publicAreaLabel: string;
  roomHoursPercent: number | null;
  roomHoursLabel: string;
  freeDrinksCount: number;
  freeHoursCount: number;
}

const SPEND_TABLE: Record<number, SpendRuleEntry> = {
  1: { publicAreaPercent: 10, publicAreaLabel: '10% off', roomHoursPercent: null, roomHoursLabel: '—', freeDrinksCount: 1, freeHoursCount: 0.5 },
  2: { publicAreaPercent: 20, publicAreaLabel: '20% off', roomHoursPercent: 5, roomHoursLabel: '5% off', freeDrinksCount: 1, freeHoursCount: 1 },
  3: { publicAreaPercent: 30, publicAreaLabel: '30% off', roomHoursPercent: 5, roomHoursLabel: '5% off', freeDrinksCount: 1, freeHoursCount: 1.5 },
  4: { publicAreaPercent: 40, publicAreaLabel: '40% off', roomHoursPercent: 10, roomHoursLabel: '10% off', freeDrinksCount: 2, freeHoursCount: 2 },
  5: { publicAreaPercent: 50, publicAreaLabel: '50% off', roomHoursPercent: 10, roomHoursLabel: '10% off', freeDrinksCount: 2, freeHoursCount: 2.5 },
  6: { publicAreaPercent: 60, publicAreaLabel: '60% off', roomHoursPercent: 20, roomHoursLabel: '20% off', freeDrinksCount: 2, freeHoursCount: 3 },
  7: { publicAreaPercent: 70, publicAreaLabel: '70% off', roomHoursPercent: 20, roomHoursLabel: '20% off', freeDrinksCount: 3, freeHoursCount: 3.5 },
  8: { publicAreaPercent: 80, publicAreaLabel: '80% off', roomHoursPercent: 30, roomHoursLabel: '30% off', freeDrinksCount: 3, freeHoursCount: 4 },
  9: { publicAreaPercent: 90, publicAreaLabel: '90% off', roomHoursPercent: 30, roomHoursLabel: '30% off', freeDrinksCount: 3, freeHoursCount: 4.5 },
  10: { publicAreaPercent: 100, publicAreaLabel: 'Free day', roomHoursPercent: 30, roomHoursLabel: '30% off', freeDrinksCount: 3, freeHoursCount: 5 },
};

export const KROO_SPEND_MATRIX: SpendMatrixRow[] = Object.entries(SPEND_TABLE).map(
  ([pts, entry]) => ({
    points: Number(pts),
    publicAreaLabel: entry.publicAreaLabel,
    roomHoursLabel: entry.roomHoursLabel,
    freeDrinksCount: entry.freeDrinksCount,
    freeHoursCount: entry.freeHoursCount,
  }),
);

export function computeSpendAmount(availablePoints: number): number {
  if (availablePoints <= 0) return 0;
  return Math.min(availablePoints, KROO_MAX_REDEEM_POINTS);
}

export function computePerksForPoints(availablePoints: number): {
  spend: number;
  perks: PointsPerkOption[];
} {
  const spend = computeSpendAmount(availablePoints);
  const row = spend > 0 ? SPEND_TABLE[spend] : null;

  const drinksCount = row ? row.freeDrinksCount : 0;
  const hoursCount = row ? row.freeHoursCount : 0;
  const publicLabel = row ? row.publicAreaLabel : 'No points available';
  const roomPercent = row ? row.roomHoursPercent : null;

  const perks: PointsPerkOption[] = [
    {
      perk: 'All Drinks',
      title: 'Free drinks',
      category: 'credit',
      redeemChannel: 'in_app',
      description: 'Add complimentary barista drink credits directly to your member balance.',
      pointsToSpend: spend,
      valueLabel: row
        ? `${drinksCount} free ${drinksCount === 1 ? 'drink' : 'drinks'}`
        : 'Requires at least 1 point',
      numericValue: row ? drinksCount : null,
      eligible: spend >= 1,
      ineligibleReason: spend < 1 ? 'Earn points from a Daily Plus check-in or referral to redeem.' : undefined,
    },
    {
      perk: 'Free Hours',
      title: 'Free hours',
      category: 'credit',
      redeemChannel: 'in_app',
      description: 'Add flexible public-area hours directly to your member credit balance.',
      pointsToSpend: spend,
      valueLabel: row
        ? `${hoursCount} free ${hoursCount === 1 ? 'hour' : 'hours'}`
        : 'Requires at least 1 point',
      numericValue: row ? hoursCount : null,
      eligible: spend >= 1,
      ineligibleReason: spend < 1 ? 'Earn points from a Daily Plus check-in or referral to redeem.' : undefined,
    },
    {
      perk: 'Public Area',
      title: 'Public area discount',
      category: 'visit_discount',
      redeemChannel: 'front_desk',
      description: 'Apply your points to reduce or cover a Public Area visit at the front desk.',
      pointsToSpend: spend,
      valueLabel: row ? `${publicLabel} visit` : 'Requires at least 1 point',
      numericValue: row ? row.publicAreaPercent : null,
      eligible: spend >= 1,
      ineligibleReason: spend < 1 ? 'Earn at least 1 point to unlock a Public Area discount.' : undefined,
      deskInstruction: 'Present your Membership Card QR at the front desk during your Public Area visit so staff can link the discount to your active record.',
    },
    {
      perk: 'Room Hours',
      title: 'Room hours discount',
      category: 'visit_discount',
      redeemChannel: 'front_desk',
      description: 'Apply your points toward a meeting or focus room booking at the front desk.',
      pointsToSpend: spend,
      valueLabel:
        row && roomPercent !== null
          ? `${row.roomHoursLabel} room booking`
          : spend === 1
            ? 'Starts at 2 points'
            : 'Requires at least 2 points',
      numericValue: roomPercent,
      eligible: spend >= 2 && roomPercent !== null,
      ineligibleReason:
        spend === 0
          ? 'Earn at least 2 points to unlock a Room Hours discount.'
          : spend === 1
            ? 'Room Hours discounts require at least 2 points in one redemption.'
            : undefined,
      deskInstruction: 'Ask staff at the front desk to apply your Room Hours discount directly to your room booking charge.',
    },
  ];

  return { spend, perks };
}
