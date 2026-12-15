import { useState } from 'react';
import { KrooPatternOverlay } from '../../components/brand/BrandAssets';
import { IconChevronRight } from '../../components/icons/Icons';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/StateViews';
import { useLab } from '../../context/labState';
import { formatCurrencyEgp, formatDateShort } from '../../lib/formatters';
import { useViewportClasses } from '../../lib/responsive';
import type {
  InvoiceRecord,
  OpenBalanceResponse,
  PaymentRecord,
} from '../../types/api';
import { InvoiceDetailModal } from './InvoiceDetailModal';

const INV_TONE: Record<InvoiceRecord['status'], 'success' | 'warning' | 'error'> = {
  paid: 'success',
  open: 'warning',
  overdue: 'error',
};

const INV_LABEL: Record<InvoiceRecord['status'], string> = {
  paid: 'Paid',
  open: 'Open',
  overdue: 'Overdue',
};

const PAY_LABEL: Record<PaymentRecord['status'], string> = {
  settled: 'Settled',
  pending: 'Pending',
};

export function BillingTab({
  openBalance,
  invoices,
  payments,
}: {
  openBalance: OpenBalanceResponse;
  invoices: InvoiceRecord[];
  payments: PaymentRecord[];
}) {
  const { viewportPreset } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null);
  const hasBalance = openBalance.openBalance > 0;

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <Card variant="default" className={vp.stackRow}>
        <KrooPatternOverlay variant="open" opacity={0.05} />
        <div className="relative min-w-0">
          <div className="text-xs font-semibold text-ink-muted">Open balance</div>
          <div className="text-2xl font-bold text-ink tabular-nums mt-0.5">
            {formatCurrencyEgp(openBalance.openBalance)}
          </div>
          {hasBalance ? (
            <div className="flex flex-col gap-0.5 mt-1 text-xs text-ink-secondary leading-relaxed">
              <span className="tabular-nums">
                {openBalance.unpaidInvoicesCount} open invoice
                {openBalance.unpaidInvoicesCount === 1 ? '' : 's'}
                {openBalance.nextDueAt
                  ? ` · Due ${formatDateShort(openBalance.nextDueAt)}`
                  : ''}
              </span>
              <span className="text-ink-muted">
                Pay by card or Instapay at the front desk.
              </span>
            </div>
          ) : (
            <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
              No balance due.
            </p>
          )}
        </div>

        <Badge
          tone={hasBalance ? 'warning' : 'success'}
          className="relative self-start sm:self-center shrink-0"
        >
          {hasBalance ? 'Balance due' : 'Settled'}
        </Badge>
      </Card>

      <div className={vp.grid2}>
        <Card variant="default" padding="none" className="overflow-hidden">
          <div className="px-4 sm:px-5 py-4 border-b border-token-subtle">
            <h2 className="text-base font-bold text-ink">Invoices ({invoices.length})</h2>
          </div>

          {invoices.length === 0 ? (
            <div className="p-4 sm:p-5">
              <EmptyState
                title="No invoices issued"
                description="Invoices for room bookings or monthly plans will appear here."
              />
            </div>
          ) : (
            <ul className="divide-y divide-divider">
              {invoices.map((inv) => {
                const isUnpaid = inv.status !== 'paid';
                return (
                  <li key={inv.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedInvoice(inv)}
                      className="w-full min-h-[44px] text-left flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 hover:bg-surface-subtle transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-ink tabular-nums">
                            {inv.invoiceNumber}
                          </span>
                          <Badge tone={INV_TONE[inv.status]}>
                            {INV_LABEL[inv.status]}
                          </Badge>
                        </div>
                        <div className="text-xs text-ink-muted mt-1 tabular-nums">
                          {isUnpaid
                            ? `Due ${formatDateShort(inv.dueAt)}`
                            : `Issued ${formatDateShort(inv.issuedAt)}`}{' '}
                          · {inv.branch}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-sm font-bold text-ink tabular-nums">
                          {formatCurrencyEgp(inv.totalEgp)}
                        </span>
                        <IconChevronRight size={15} className="text-ink-muted" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card variant="default" padding="none" className="overflow-hidden">
          <div className="px-4 sm:px-5 py-4 border-b border-token-subtle">
            <h2 className="text-base font-bold text-ink">
              Recent Payments ({payments.length})
            </h2>
          </div>

          {payments.length === 0 ? (
            <div className="p-4 sm:p-5">
              <EmptyState
                title="No settled payments"
                description="Completed card, Instapay, and front-desk settlements will be listed here."
              />
            </div>
          ) : (
            <ul className="divide-y divide-divider">
              {payments.map((pay) => (
                <li
                  key={pay.id}
                  className="flex items-start justify-between gap-3 px-4 sm:px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-ink leading-snug">
                      {pay.description}
                    </div>
                    <div className="text-xs text-ink-muted mt-1 tabular-nums">
                      {formatDateShort(pay.at)} · {pay.method} · {pay.invoiceNumber}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-ink tabular-nums">
                      {formatCurrencyEgp(pay.amountEgp)}
                    </div>
                    <div className="text-xs text-status-success-text font-semibold">
                      {PAY_LABEL[pay.status]}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <InvoiceDetailModal
        invoice={selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
      />
    </div>
  );
}
