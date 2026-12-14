import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { formatCurrencyEgp, formatDateShort } from '../../lib/formatters';
import type { InvoiceRecord } from '../../types/api';

const INV_TONE: Record<InvoiceRecord['status'], 'success' | 'warning' | 'error'> = {
  paid: 'success',
  open: 'warning',
  overdue: 'error',
};

export function InvoiceDetailModal({
  invoice,
  onClose,
}: {
  invoice: InvoiceRecord | null;
  onClose: () => void;
}) {
  return (
    <Modal
      open={Boolean(invoice)}
      onClose={onClose}
      title={invoice ? `Invoice ${invoice.invoiceNumber}` : 'Invoice details'}
      subtitle={
        invoice
          ? `${invoice.branch} · Issued ${formatDateShort(invoice.issuedAt)}`
          : undefined
      }
      maxWidth={500}
    >
      {invoice && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 p-3 rounded-[12px] bg-surface-subtle border border-token-subtle text-sm">
            <span className="text-ink-secondary">
              Due {formatDateShort(invoice.dueAt)}
            </span>
            <Badge tone={INV_TONE[invoice.status]}>{invoice.status}</Badge>
          </div>

          <ul className="divide-y divide-divider text-sm">
            {invoice.lineItems.map((line) => (
              <li
                key={line.label}
                className="flex items-center justify-between gap-3 py-2.5"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-ink">{line.label}</div>
                  <div className="text-xs text-ink-muted">{line.quantity}</div>
                </div>
                <span className="font-semibold text-ink tabular-nums shrink-0">
                  {formatCurrencyEgp(line.amountEgp)}
                </span>
              </li>
            ))}
          </ul>

          <div className="p-3.5 rounded-[12px] bg-surface-subtle border border-token-subtle flex flex-col gap-2 text-sm tabular-nums">
            <div className="flex justify-between">
              <span className="text-ink-secondary">Subtotal</span>
              <span>{formatCurrencyEgp(invoice.subtotalEgp)}</span>
            </div>
            {invoice.discountEgp > 0 && (
              <div className="flex justify-between text-status-success-text">
                <span>{invoice.discountLabel ?? 'Member discount'}</span>
                <span>-{formatCurrencyEgp(invoice.discountEgp)}</span>
              </div>
            )}
            <div className="pt-2 border-t border-token-subtle flex justify-between text-base font-bold text-ink">
              <span>Total</span>
              <span>{formatCurrencyEgp(invoice.totalEgp)}</span>
            </div>
          </div>

          <Button variant="secondary" fullWidth onClick={onClose}>
            Close
          </Button>
        </div>
      )}
    </Modal>
  );
}
