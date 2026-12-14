import { useState } from 'react';
import { IconSignOut } from '../../components/icons/Icons';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Switch } from '../../components/ui/Switch';
import { useLab } from '../../context/labState';

export function SettingsTab({ onSignOut }: { onSignOut: () => void }) {
  const { showToast } = useLab();
  const [pointsAlerts, setPointsAlerts] = useState(true);
  const [bookingAlerts, setBookingAlerts] = useState(true);
  const [billingAlerts, setBillingAlerts] = useState(true);

  const togglePref = (
    label: string,
    setter: (v: boolean) => void,
    next: boolean,
  ) => {
    setter(next);
    showToast(`${label} ${next ? 'enabled' : 'muted'}`, 'info');
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <Card variant="default" className="p-4 sm:p-5 flex flex-col gap-2">
        <div className="mb-1">
          <h2 className="text-base font-bold text-ink">Notification Preferences</h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Control local prototype alerts for points activity, room bookings, and statements.
          </p>
        </div>

        <div className="divide-y divide-[#141214]/10">
          <Switch
            label="Points & tier updates"
            description="Notify when check-ins, referrals, or redemptions update your balance"
            checked={pointsAlerts}
            onChange={(v) => togglePref('Points & tier alerts', setPointsAlerts, v)}
          />
          <Switch
            label="Room booking reminders"
            description="Reminders before upcoming meeting or focus room sessions"
            checked={bookingAlerts}
            onChange={(v) => togglePref('Booking reminders', setBookingAlerts, v)}
          />
          <Switch
            label="Billing & invoice notices"
            description="Alerts when new invoices or settled receipts are posted"
            checked={billingAlerts}
            onChange={(v) => togglePref('Billing notices', setBillingAlerts, v)}
          />
        </div>
      </Card>

      <Card variant="subtle" className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div>
          <h2 className="text-sm font-bold text-ink">Sign out of this device</h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Ends your active prototype email session and returns to the OTP sign-in screen.
          </p>
        </div>
        <Button
          variant="secondary"
          className="w-full sm:w-auto shrink-0"
          leftIcon={<IconSignOut size={16} />}
          onClick={onSignOut}
        >
          Sign out
        </Button>
      </Card>
    </div>
  );
}
