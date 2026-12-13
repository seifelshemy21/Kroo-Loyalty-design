import { useState } from 'react';
import { IconReceipt } from '../components/icons/Icons';
import { AppShell } from '../components/layout/AppShell';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { SkeletonScreen } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/StateViews';
import { useAuth } from '../context/authState';
import { useLab } from '../context/labState';
import { useAsyncData } from '../hooks/useAsyncData';
import { krooApiService } from '../services/krooApiService';
import { KrooApiError, type InvoiceRecord } from '../types/api';
import { formatCurrencyEgp, formatDateShort } from '../utils/formatters';

type FinanceTab = 'payments' | 'invoices';

export function PaymentsInvoicesScreen() {
  const { sessionEmail, dataVersion } = useAuth();
  const { navigate } = useLab();

  const [tab, setTab] = useState<FinanceTab>('payments');
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null);
  const [settleModalOpen, setSettleModalOpen] = useState(false);

  const { data, loading, error, reload } = useAsyncData(async () => {
    if (!sessionEmail) {
      throw new KrooApiError(401, 'Sign in with your KROO email to continue.');
    }
    const [openBalance, payments, invoices] = await Promise.all([
      krooApiService.getOpenBalance(sessionEmail),
      krooApiService.getPayments(sessionEmail),
      krooApiService.getInvoices(sessionEmail),
    ]);
    return { openBalance, payments, invoices };
  }, [sessionEmail, dataVersion]);

  return (
    <AppShell
      title="Payments & Invoices"
      subtitle="What you paid and any open balance on your account"
    >
      {loading && <SkeletonScreen rows={3} />}

      {!loading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={reload}
          onSignIn={() => navigate('auth-email')}
        />
      )}

      {!loading && !error && data && (
        <div className="flex flex-col gap-6">
          <Card
            variant={data.openBalance.openBalance > 0 ? 'tinted' : 'elevated'}
            className="py-[22px] px-6"
          >
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#534d4a]">
                    Open balance
                  </span>
                  <Badge tone={data.openBalance.openBalance > 0 ? 'umber' : 'moss'}>
                    {data.openBalance.openBalance > 0
                      ? `${data.openBalance.unpaidInvoicesCount} unpaid`
                      : 'All settled'}
                  </Badge>
                </div>
                <div className="tabular-nums text-3xl font-extrabold mt-1.5 text-[#141214]">
                  {formatCurrencyEgp(data.openBalance.openBalance)}
                </div>
                {data.openBalance.nextDueAt && (
                  <p className="text-xs text-[#534d4a] mt-1">
                    Next due date: {formatDateShort(data.openBalance.nextDueAt)}
                  </p>
                )}
              </div>

              {data.openBalance.openBalance > 0 && (
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setSettleModalOpen(true)}
                >
                  How to settle balance
                </Button>
              )}
            </div>
          </Card>

          <div className="flex items-center justify-between flex-wrap gap-3">
            <SegmentedControl
              value={tab}
              onChange={setTab}
              options={[
                { value: 'payments', label: 'Payments', count: data.payments.length },
                { value: 'invoices', label: 'Invoices', count: data.invoices.length },
              ]}
            />
          </div>

          {tab === 'payments' && (
            <>
              {data.payments.length === 0 ? (
                <EmptyState
                  title="No payments recorded yet"
                  description="Payments settled via card, Instapay, or at the KROO front desk appear here."
                />
              ) : (
                <Card variant="default" className="p-3">
                  <div className="flex flex-col gap-3">
                    {data.payments.map((pay) => (
                      <div
                        key={pay.id}
                        className="flex items-center justify-between gap-3.5 px-4 py-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <strong className="text-sm text-[#141214]">
                              {pay.description}
                            </strong>
                            <Badge tone="moss">{pay.status}</Badge>
                          </div>
                          <div className="text-xs text-[#6f6864] mt-0.5">
                            {formatDateShort(pay.at)} · {pay.method} · {pay.branch} ·{' '}
                            {pay.invoiceNumber}
                          </div>
                        </div>

                        <div className="tabular-nums text-base font-bold shrink-0 text-[#141214]">
                          {formatCurrencyEgp(pay.amountEgp)}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </>
          )}

          {tab === 'invoices' && (
            <>
              {data.invoices.length === 0 ? (
                <EmptyState
                  title="No invoices yet"
                  description="Invoices for room bookings, plans, and hour packages appear here once issued."
                />
              ) : (
                <Card variant="default" className="p-3">
                  <div className="flex flex-col gap-3">
                    {data.invoices.map((inv) => (
                      <div
                        key={inv.id}
                        className="flex items-center justify-between gap-3.5 px-4 py-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10 flex-wrap"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-[10px] bg-white border border-[#141214]/10 inline-flex items-center justify-center text-[#a52517] shrink-0">
                            <IconReceipt size={16} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <strong className="text-sm text-[#141214]">
                                {inv.invoiceNumber}
                              </strong>
                              <Badge tone={inv.status === 'paid' ? 'moss' : 'umber'}>
                                {inv.status}
                              </Badge>
                            </div>
                            <div className="text-xs text-[#6f6864] mt-0.5">
                              Issued {formatDateShort(inv.issuedAt)} · Due{' '}
                              {formatDateShort(inv.dueAt)} · {inv.branch}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <strong className="tabular-nums text-base text-[#141214]">
                            {formatCurrencyEgp(inv.totalEgp)}
                          </strong>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setSelectedInvoice(inv)}
                          >
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </>
          )}

          <Modal
            open={Boolean(selectedInvoice)}
            onClose={() => setSelectedInvoice(null)}
            title={
              selectedInvoice ? `Invoice ${selectedInvoice.invoiceNumber}` : 'Invoice'
            }
            subtitle={
              selectedInvoice
                ? `${selectedInvoice.branch} · Issued ${formatDateShort(
                    selectedInvoice.issuedAt,
                  )}`
                : undefined
            }
          >
            {selectedInvoice && (
              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#534d4a]">
                    Due {formatDateShort(selectedInvoice.dueAt)}
                  </span>
                  <Badge tone={selectedInvoice.status === 'paid' ? 'moss' : 'umber'}>
                    {selectedInvoice.status}
                  </Badge>
                </div>

                <div className="p-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10 flex flex-col gap-3">
                  {selectedInvoice.lineItems.map((line) => (
                    <div
                      key={line.label}
                      className="flex justify-between gap-2.5 text-sm"
                    >
                      <span>
                        {line.label}{' '}
                        <span className="text-[#6f6864] text-xs">
                          ({line.quantity})
                        </span>
                      </span>
                      <span className="tabular-nums">
                        {formatCurrencyEgp(line.amountEgp)}
                      </span>
                    </div>
                  ))}

                  {selectedInvoice.discountEgp > 0 && (
                    <div className="flex justify-between text-sm text-[#35582a]">
                      <span>
                        {selectedInvoice.discountLabel ?? 'Member discount'}
                      </span>
                      <span className="tabular-nums">
                        -{formatCurrencyEgp(selectedInvoice.discountEgp)}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-[#141214]/10 pt-2.5 flex justify-between text-base">
                    <strong>Total</strong>
                    <strong className="tabular-nums">
                      {formatCurrencyEgp(selectedInvoice.totalEgp)}
                    </strong>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => setSelectedInvoice(null)}
                >
                  Close
                </Button>
              </div>
            )}
          </Modal>

          <Modal
            open={settleModalOpen}
            onClose={() => setSettleModalOpen(false)}
            title="Settle open balance"
            subtitle={formatCurrencyEgp(data.openBalance.openBalance)}
            maxWidth={440}
          >
            <div className="flex flex-col gap-5">
              <p className="text-sm text-[#534d4a]">
                Open invoices can be settled by card, Instapay, or cash at any KROO front desk. Staff immediately update your balance once payment is logged.
              </p>
              <div className="p-3.5 rounded-[14px] bg-[#faf8f5] border border-[#141214]/10 text-xs text-[#534d4a]">
                Show your Membership Card QR at the front desk to link payment directly to your open invoice.
              </div>
              <div className="flex gap-2.5">
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => setSettleModalOpen(false)}
                >
                  Close
                </Button>
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => {
                    setSettleModalOpen(false);
                    navigate('membership-card');
                  }}
                >
                  Open Membership Card
                </Button>
              </div>
            </div>
          </Modal>
        </div>
      )}
    </AppShell>
  );
}
