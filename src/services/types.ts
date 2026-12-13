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
} from '../types/api';
import type { SamplePersonaId } from '../types/lab';

export interface AuthSession {
  accessToken: string;
  email: string;
  signedInAt: string;
}

export interface AuthService {
  sendOtp(email: string): Promise<{ email: string; expiresInSeconds: number }>;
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
  getBookings(email: string): Promise<BookingRecord[]>;
  getPayments(email: string): Promise<PaymentRecord[]>;
  getInvoices(email: string): Promise<InvoiceRecord[]>;
  getOpenBalance(email: string): Promise<OpenBalanceResponse>;
  redeemPoints(request: RedeemPointsRequest): Promise<RedeemPointsResponse>;
}
