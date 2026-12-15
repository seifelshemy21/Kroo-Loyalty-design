import { useState, type FormEvent } from 'react';
import { IconEdit } from '../../components/icons/Icons';
import { Badge, TierBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { ProgressBar } from '../../components/ui/Progress';
import { useLab } from '../../context/labState';
import { formatDateShort } from '../../lib/formatters';
import { useViewportClasses } from '../../lib/responsive';
import type { MemberProfileResponse } from '../../types/api';

const PLAN_STATUS_LABEL: Record<'active' | 'expiring', string> = {
  active: 'Active',
  expiring: 'Expiring',
};

interface ProfileDraft {
  fullName: string;
  email: string;
  phone: string;
}

interface ProfileFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function AccountOverviewTab({
  profile,
}: {
  profile: MemberProfileResponse;
}) {
  const { viewportPreset, showToast } = useLab();
  const vp = useViewportClasses(viewportPreset);

  const [overridesByMember, setOverridesByMember] = useState<Record<string, ProfileDraft>>({});
  const [editOpen, setEditOpen] = useState(false);
  const [draft, setDraft] = useState<ProfileDraft>({
    fullName: profile.fullName,
    email: profile.email,
    phone: '',
  });
  const [errors, setErrors] = useState<ProfileFormErrors>({});

  const activeOverride = overridesByMember[profile.memberId];
  const displayedFullName = activeOverride?.fullName ?? profile.fullName;
  const displayedEmail = activeOverride?.email ?? profile.email;
  const displayedPhone = activeOverride?.phone ?? '';

  const openEditModal = () => {
    setDraft({
      fullName: displayedFullName,
      email: displayedEmail,
      phone: displayedPhone,
    });
    setErrors({});
    setEditOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = draft.fullName.trim();
    const trimmedEmail = draft.email.trim();
    const trimmedPhone = draft.phone.trim();

    const nextErrors: ProfileFormErrors = {};
    if (!trimmedName) {
      nextErrors.fullName = 'Enter your full name.';
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (trimmedPhone) {
      const digitsOnly = trimmedPhone.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        nextErrors.phone = 'Enter a valid phone number (at least 7 digits).';
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setOverridesByMember((prev) => ({
      ...prev,
      [profile.memberId]: {
        fullName: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
      },
    }));
    setEditOpen(false);
    showToast('Profile information updated');
  };

  return (
    <>
      <div className={vp.grid2}>
        <Card variant="default" className="flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2.5 flex-wrap">
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-ink">{displayedFullName}</h2>
                <p className="text-xs text-ink-muted mt-0.5 break-all">{displayedEmail}</p>
              </div>
              <TierBadge tier={profile.tier.tierName} />
            </div>

            <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-token-subtle text-xs sm:text-sm">
              <div>
                <dt className="text-ink-muted">Member ID</dt>
                <dd className="font-bold text-ink tabular-nums mt-0.5">{profile.memberId}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Branch</dt>
                <dd className="font-bold text-ink mt-0.5">{profile.branchName}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Phone</dt>
                <dd
                  className={`mt-0.5 tabular-nums ${displayedPhone
                    ? 'font-semibold text-ink-secondary'
                    : 'text-ink-muted'
                    }`}
                >
                  {displayedPhone || 'Not added'}
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Member since</dt>
                <dd className="font-semibold text-ink-secondary tabular-nums mt-0.5">
                  {formatDateShort(profile.memberSince)}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-ink-muted">Credits</dt>
                <dd className="font-semibold text-ink-secondary tabular-nums mt-0.5">
                  {profile.freeDrinksCredit} drinks · {profile.freeHoursCredit}h
                </dd>
              </div>
            </dl>

            {profile.tier.perksSummary.length > 0 && (
              <div className="pt-3 border-t border-token-subtle">
                <div className="text-xs font-semibold text-ink-muted mb-1.5">
                  {profile.tier.tierName} tier benefits
                </div>
                <ul className="flex flex-col gap-1 text-xs text-ink-secondary">
                  {profile.tier.perksSummary.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-accent-primary mt-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-token-subtle flex flex-wrap gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              className="w-full sm:w-auto"
              leftIcon={<IconEdit size={14} />}
              onClick={openEditModal}
            >
              Edit information
            </Button>
          </div>
        </Card>

        <Card variant="default" className="flex flex-col gap-3.5">
          <h2 className="text-base font-bold text-ink">Plans &amp; Packages</h2>

          {profile.activePlans.length === 0 && profile.hourPackages.length === 0 ? (
            <p className="text-sm text-ink-secondary leading-relaxed">
              Daily Plus access. Plans or room packs added at the front desk appear here.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {profile.activePlans.map((plan) => (
                <div
                  key={plan.id}
                  className="p-3.5 rounded-token-md bg-surface-subtle border border-token-subtle"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <strong className="text-sm text-ink">{plan.name}</strong>
                    <Badge tone={plan.status === 'active' ? 'success' : 'warning'}>
                      {PLAN_STATUS_LABEL[plan.status]}
                    </Badge>
                  </div>
                  {plan.description && (
                    <p className="text-xs text-ink-secondary mt-1.5 leading-relaxed">
                      {plan.description}
                    </p>
                  )}
                  <div className="text-xs text-ink-muted mt-1.5 tabular-nums">
                    {plan.branch} · Renews {formatDateShort(plan.renewsAt)}
                  </div>
                </div>
              ))}

              {profile.hourPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-3.5 rounded-token-md bg-surface-subtle border border-token-subtle flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <strong className="text-sm text-ink">{pkg.name}</strong>
                    <Badge tone="neutral" className="tabular-nums">
                      {pkg.hoursRemaining} / {pkg.totalHours}h left
                    </Badge>
                  </div>
                  <ProgressBar
                    value={pkg.hoursRemaining}
                    max={pkg.totalHours}
                    height={6}
                    label={`${pkg.name} hours remaining`}
                  />
                  <div className="text-xs text-ink-muted tabular-nums">
                    Expires {formatDateShort(pkg.expiresAt)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit information"
        subtitle="Update your name, email, and phone number"
        maxWidth={460}
      >
        <form onSubmit={handleSave} className="flex flex-col gap-4" noValidate>
          <Input
            label="Full name"
            value={draft.fullName}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, fullName: undefined }));
              setDraft((prev) => ({ ...prev, fullName: e.target.value }));
            }}
            placeholder="Enter your full name"
            error={errors.fullName}
            autoComplete="name"
          />

          <Input
            label="Email address"
            type="email"
            value={draft.email}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, email: undefined }));
              setDraft((prev) => ({ ...prev, email: e.target.value }));
            }}
            placeholder="Enter your email address"
            error={errors.email}
            autoComplete="email"
          />

          <Input
            label="Phone number"
            type="tel"
            value={draft.phone}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, phone: undefined }));
              setDraft((prev) => ({ ...prev, phone: e.target.value }));
            }}
            onClear={() => {
              setErrors((prev) => ({ ...prev, phone: undefined }));
              setDraft((prev) => ({ ...prev, phone: '' }));
            }}
            clearLabel="Clear phone number"
            placeholder="+20 100 000 0000"
            error={errors.phone}
            autoComplete="tel"
          />

          <div
            className={`flex gap-2.5 pt-2 ${vp.isMobile ? 'flex-col-reverse' : 'flex-col-reverse sm:flex-row'
              }`}
          >
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => setEditOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" fullWidth>
              Save changes
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
