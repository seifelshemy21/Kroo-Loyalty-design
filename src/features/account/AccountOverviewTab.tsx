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
    phone: profile.phone ?? '',
  });
  const [errors, setErrors] = useState<ProfileFormErrors>({});

  const activeOverride = overridesByMember[profile.memberId];
  const displayedFullName = activeOverride?.fullName ?? profile.fullName;
  const displayedEmail = activeOverride?.email ?? profile.email;
  const displayedPhone = activeOverride?.phone ?? profile.phone ?? '';

  const detailGroups: Array<{
    title: string;
    rows: Array<{
      label: string;
      value?: string;
      tabular?: boolean;
      breakWords?: boolean;
      fullSpan?: boolean;
    }>;
  }> = [
    {
      title: 'Contact',
      rows: [
        { label: 'Full name', value: displayedFullName, fullSpan: true },
        { label: 'Email', value: displayedEmail, breakWords: true, fullSpan: true },
        { label: 'Phone', value: displayedPhone, tabular: true, fullSpan: true },
      ],
    },
    {
      title: 'Background',
      rows: [
        { label: 'Describes as', value: profile.describesAs },
        { label: 'Occupation', value: profile.occupation },
        { label: 'University', value: profile.university, fullSpan: true },
        { label: 'Company', value: profile.company, fullSpan: true },
      ],
    },
    {
      title: 'Membership',
      rows: [
        { label: 'Referred by', value: profile.referredBy },
        { label: 'Invoicing name', value: profile.invoicingName },
        { label: 'Member since', value: formatDateShort(profile.memberSince), tabular: true },
        { label: 'Signed up at', value: profile.signedUpAt },
      ],
    },
  ];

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

  const layoutGridClass = vp.isMobile
    ? 'grid grid-cols-1 gap-4 items-start'
    : vp.isTablet
      ? 'grid grid-cols-1 gap-5 items-start'
      : 'grid grid-cols-1 gap-5 items-start lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]';

  const groupGridClass =
    viewportPreset === 'mobile-sm'
      ? 'grid grid-cols-1 gap-3.5'
      : 'grid grid-cols-1 min-[360px]:grid-cols-2 gap-x-5 gap-y-3.5';

  return (
    <>
      <div className={layoutGridClass}>
        <Card variant="default" className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2.5 flex-wrap">
            <div className="flex items-center gap-2.5 flex-wrap min-w-0">
              <h2 className="text-base font-bold text-ink">Details</h2>
              <TierBadge tier={profile.tier.tierName} />
            </div>
            <Button
              variant="secondary"
              size="sm"
              aria-label="Edit profile information"
              leftIcon={<IconEdit size={14} />}
              onClick={openEditModal}
              className="shrink-0"
            >
              Edit
            </Button>
          </div>

          <div className="flex flex-col gap-5">
            {detailGroups.map((group, idx) => (
              <section
                key={group.title}
                aria-label={group.title}
                className={idx > 0 ? 'pt-4 border-t border-token-subtle' : ''}
              >
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-3">
                  {group.title}
                </h3>
                <dl className={groupGridClass}>
                  {group.rows.map((row) => {
                    const trimmed = row.value?.trim();
                    return (
                      <div
                        key={row.label}
                        className={row.fullSpan ? 'col-span-full min-w-0' : 'min-w-0'}
                      >
                        <dt className="text-xs text-ink-muted">{row.label}</dt>
                        <dd
                          className={[
                            'text-sm leading-snug mt-0.5',
                            trimmed ? 'font-semibold text-ink' : 'font-normal text-ink-muted',
                            row.tabular ? 'tabular-nums' : '',
                            row.breakWords ? 'break-words' : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        >
                          {trimmed || '—'}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </section>
            ))}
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
