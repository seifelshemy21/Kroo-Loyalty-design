import { useAuth } from '../context/authState';
import { krooApiService } from '../services/mock';
import {
  KrooApiError,
  type InvoiceRecord,
  type MemberProfileResponse,
  type OpenBalanceResponse,
  type PaymentRecord,
} from '../types/api';
import { useAsyncData } from './useAsyncData';

export interface AccountDataPayload {
  profile: MemberProfileResponse;
  openBalance: OpenBalanceResponse;
  invoices: InvoiceRecord[];
  payments: PaymentRecord[];
}

export function useAccountData() {
  const { sessionEmail, dataVersion } = useAuth();

  return useAsyncData<AccountDataPayload>(
    async () => {
      if (!sessionEmail) {
        throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
      }
      const [profile, openBalance, invoices, payments] = await Promise.all([
        krooApiService.getMemberProfile(sessionEmail),
        krooApiService.getOpenBalance(sessionEmail),
        krooApiService.getInvoices(sessionEmail),
        krooApiService.getPayments(sessionEmail),
      ]);
      return { profile, openBalance, invoices, payments };
    },
    [sessionEmail, dataVersion],
    `account:${sessionEmail ?? 'anon'}`,
  );
}
