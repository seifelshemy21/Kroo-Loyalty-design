import type {
  BookingRecord,
  InvoiceRecord,
  MeResponse,
  MemberPageResponse,
  MemberProfileResponse,
  OpenBalanceResponse,
  PaymentRecord,
  PointsHistoryItem,
  PointsSummaryResponse,
  RedeemPointsRequest,
  RedeemPointsResponse,
  RegistrationFormDraft,
  UnifiedActivityItem,
} from '../../types/api';
import type { CafeCategory, CafeMenuQuery, CafeProduct } from '../../types/cafe';
import type { SamplePersonaId } from '../../types/lab';

export interface AuthSession {
  accessToken: string;
  email: string;
  signedInAt: string;
}

export interface AuthService {
  sendOtp(email: string): Promise<{ email: string; expiresInSeconds: number }>;
  registerMember(draft: RegistrationFormDraft): Promise<{
    email: string;
    expiresInMinutes: number;
    retryAfterSeconds: number;
  }>;
  verifyOtp(email: string, code: string): Promise<AuthSession>;
  getSession(): AuthSession | null;
  signOut(): Promise<void>;
  switchSampleSession(personaId: SamplePersonaId): Promise<AuthSession>;
}

export interface KrooApiService {
  getMe(): Promise<MeResponse>;
  getMemberProfile(email: string): Promise<MemberProfileResponse>;
  getMemberPoints(email: string): Promise<PointsSummaryResponse>;
  getPointsHistory(email: string): Promise<PointsHistoryItem[]>;
  getMemberPage(email: string): Promise<MemberPageResponse>;
  getUnifiedActivity(email: string): Promise<UnifiedActivityItem[]>;
  getBookings(email: string): Promise<BookingRecord[]>;
  getPayments(email: string): Promise<PaymentRecord[]>;
  getInvoices(email: string): Promise<InvoiceRecord[]>;
  getOpenBalance(email: string): Promise<OpenBalanceResponse>;
  redeemPoints(request: RedeemPointsRequest): Promise<RedeemPointsResponse>;
}

export interface CafeService {
  getCategories(): Promise<CafeCategory[]>;
  getProducts(query?: CafeMenuQuery): Promise<CafeProduct[]>;
  getProductById(id: string): Promise<CafeProduct>;
}
