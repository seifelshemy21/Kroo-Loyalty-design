/**
 * KROO Loyalty API Contract Types
 * Aligned strictly with KROO Loyalty App Developer Guide v1.0.
 */

export type TierName = 'Visitor' | 'Resident' | 'Collaborator' | 'Visionary';

export type PerkCode = 'All Drinks' | 'Free Hours' | 'Public Area' | 'Room Hours';

export type PointsHistoryKind = 'earned' | 'spent';

export type PointsHistoryType =
  | 'checkin'
  | 'referral_given'
  | 'referral_received'
  | 'opening_balance'
  | 'adjustment'
  | 'public_area'
  | 'room_hours'
  | 'drinks'
  | 'hours';

export interface MeResponse {
  role: 'member';
  email: string;
  fullName: string;
  branch: string;
  branchName: string;
}

export interface TierProgress {
  tierName: TierName;
  nextTier: TierName | null;
  pointsRemaining: number;
  pointsEarnedInWindow: number;
  targetPointsForNextTier: number | null;
  activeDaysInWindow: number;
  requiredActiveDaysForNextTier: number | null;
  windowDays: number | null;
  publicAreaDiscountPercent: number;
  roomsDiscountPercent: number;
  perksSummary: string[];
}

export interface ActivePlan {
  id: string;
  name: string;
  branch: string;
  status: 'active' | 'expiring';
  renewsAt: string;
  description: string;
}

export interface HourPackage {
  id: string;
  name: string;
  hoursRemaining: number;
  totalHours: number;
  expiresAt: string;
}

export interface MemberProfileResponse {
  memberId: string;
  email: string;
  fullName: string;
  phone?: string;
  describesAs?: string;
  occupation?: string;
  university?: string;
  company?: string;
  referredBy?: string;
  invoicingName?: string;
  branch: string;
  branchName: string;
  memberSince: string;
  signedUpAt?: string;
  points: number;
  freeDrinksCredit: number;
  freeHoursCredit: number;
  qrCodeURL: string;
  tier: TierProgress;
  activePlans: ActivePlan[];
  hourPackages: HourPackage[];
  openBalance: number;
  currency: 'EGP';
  lastSyncedAt: string;
}

export interface PointsPerkOption {
  perk: PerkCode;
  title: string;
  category: 'credit' | 'visit_discount';
  redeemChannel: 'in_app' | 'front_desk';
  description: string;
  pointsToSpend: number;
  valueLabel: string;
  numericValue: number | null;
  eligible: boolean;
  ineligibleReason?: string;
  deskInstruction?: string;
}

export interface TierDefinition {
  tierName: TierName;
  minPoints: number | null;
  minActiveDays: number | null;
  windowDays: number | null;
  publicAreaDiscountPercent: number;
  roomsDiscountPercent: number;
  accentColorToken: string;
}

export interface SpendMatrixRow {
  points: number;
  publicAreaLabel: string;
  roomHoursLabel: string;
  freeDrinksCount: number;
  freeHoursCount: number;
}

export interface EarningRules {
  dailyPlusCheckin: number;
  referralGiver: number;
  referralReceiver: number;
}

export interface PointsSummaryResponse {
  availablePoints: number;
  spend: number;
  maxSpend: number;
  perks: PointsPerkOption[];
  earningRules: EarningRules;
  tiersTable: TierDefinition[];
  spendMatrix: SpendMatrixRow[];
  lastSyncedAt: string;
}

export interface PointsHistoryItem {
  id: string;
  at: string;
  kind: PointsHistoryKind;
  type: PointsHistoryType;
  points: number;
  label: string;
  branch: string;
  note?: string;
}

export interface RedeemPointsRequest {
  email: string;
  perk: PerkCode;
  preview?: boolean;
  table?: string;
  recordId?: string;
}

export interface RedeemPointsResponse {
  perk: PerkCode;
  preview: boolean;
  pointsSpent: number;
  freeDrinksAdded?: number;
  freeHoursAdded?: number;
  freeDrinksCredit: number;
  freeHoursCredit: number;
  pointsLeft: number;
  valueLabel: string;
  transactionId?: string;
  redeemedAt?: string;
}

export interface VisitRecord {
  id: string;
  at: string;
  branch: string;
  areaType: 'Public Area' | 'Meeting Room' | 'Focus Room';
  checkInType: 'Daily Plus' | 'Plan' | 'Hour Package' | 'Room Booking';
  durationLabel: string;
  pointsEarned: number;
  discountApplied?: string;
}

export interface CafeOrderRecord {
  id: string;
  at: string;
  branch: string;
  items: string[];
  totalEgp: number;
  paidWithFreeDrinks: number;
  status: 'served' | 'credited';
}

export interface MemberPageResponse {
  visits: VisitRecord[];
  cafeOrders: CafeOrderRecord[];
  invoices: InvoiceRecord[];
}

export interface BookingRecord {
  id: string;
  reference: string;
  roomName: string;
  roomCategory: 'Meeting Room' | 'Focus Room' | 'Boardroom';
  branch: string;
  dateLabel: string;
  timeRange: string;
  startAt: string;
  durationHours: number;
  capacity: number;
  status: 'confirmed' | 'completed' | 'cancelled';
  baseRateEgp: number;
  tierDiscountPercent: number;
  finalRateEgp: number;
  amenities: string[];
  notes?: string;
}

export interface PaymentRecord {
  id: string;
  reference: string;
  at: string;
  amountEgp: number;
  method: 'Card' | 'Instapay' | 'Cash at Front Desk' | 'Bank Transfer';
  branch: string;
  invoiceNumber: string;
  status: 'settled' | 'pending';
  description: string;
}

export interface InvoiceLineItem {
  label: string;
  quantity: string;
  amountEgp: number;
}

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  issuedAt: string;
  dueAt: string;
  branch: string;
  status: 'paid' | 'open' | 'overdue';
  subtotalEgp: number;
  discountLabel?: string;
  discountEgp: number;
  totalEgp: number;
  lineItems: InvoiceLineItem[];
}

export interface OpenBalanceResponse {
  openBalance: number;
  currency: 'EGP';
  unpaidInvoicesCount: number;
  nextDueAt: string | null;
  lastSyncedAt: string;
}

export type KrooErrorStatus = 401 | 403 | 404 | 422 | 429 | 503;

export type MemberGender = 'Male' | 'Female' | 'Other';

/**
 * Documented member category labels from Guide PDF p. 3.
 * UNRESOLVED CONTRACT: Guide PDF p. 3 states "a list from Student, Employee,
 * Freelancer, Entrepreneur, Consultant" without establishing the JSON wire
 * representation (single value vs. array vs. delimited string).
 */
export type MemberCategory =
  | 'Student'
  | 'Employee'
  | 'Freelancer'
  | 'Entrepreneur'
  | 'Consultant';

/**
 * Design Lab in-memory registration form draft.
 * Note: `selectedCategories` is for visual preview only; exact API JSON
 * serialization of `category` remains unresolved until confirmed by API owner.
 */
export interface RegistrationFormDraft {
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  hasDifferentWhatsapp: boolean;
  whatsappNumber: string;
  gender: MemberGender | null;
  dob: string;
  selectedCategories: MemberCategory[];
  district: string;
  occupation: string;
  company: string;
  eduInstitute: string;
  awarenessChannel: string;
}

export interface UnifiedActivityItem {
  id: string;
  at: string;
  category: 'points' | 'visit' | 'cafe' | 'invoice';
  title: string;
  subtitle: string;
  branch: string;
  amountLabel: string;
  amountTone: 'success' | 'warning' | 'error' | 'neutral';
  meta?: string;
}

export class KrooApiError extends Error {
  status: KrooErrorStatus;
  error: string;
  cachedAt?: string;

  constructor(status: KrooErrorStatus, error: string, cachedAt?: string) {
    super(error);
    this.name = 'KrooApiError';
    this.status = status;
    this.error = error;
    this.cachedAt = cachedAt;
  }
}
