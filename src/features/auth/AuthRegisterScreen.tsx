import { useRef, useState, type FormEvent } from 'react';
import { KrooLogo, KrooPatternOverlay } from '../../components/brand/BrandAssets';
import {
  IconArrowLeft,
  IconMail,
  IconShield,
  IconWifiOff,
} from '../../components/icons/Icons';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ChoiceGroup, type ChoiceOption } from '../../components/ui/ChoiceGroup';
import { DisclosureSection } from '../../components/ui/DisclosureSection';
import { Input } from '../../components/ui/Input';
import { SampleDataBanner } from '../../components/ui/StateViews';
import { Switch } from '../../components/ui/Switch';
import { useAuth } from '../../context/authState';
import { useLab } from '../../context/labState';
import { useViewportClasses } from '../../lib/responsive';
import { useNavigate } from '../../lib/routerState';
import type {
  MemberCategory,
  MemberGender,
  RegistrationFormDraft,
} from '../../types/api';

type PreviewMode =
  | 'interactive'
  | 'validation_422'
  | 'rate_limit_429'
  | 'loading'
  | 'disabled'
  | 'success'
  | 'offline';

type FieldErrors = Partial<
  Record<
    'firstName' | 'lastName' | 'email' | 'phoneNumber' | 'dob',
    string
  >
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DOB_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const GENDER_OPTIONS: Array<ChoiceOption<MemberGender>> = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
];

/**
 * Documented category labels from Guide PDF p. 3.
 * Visual preview only — exact JSON wire representation is unresolved.
 */
const CATEGORY_OPTIONS: Array<ChoiceOption<MemberCategory>> = [
  { value: 'Student', label: 'Student' },
  { value: 'Employee', label: 'Employee' },
  { value: 'Freelancer', label: 'Freelancer' },
  { value: 'Entrepreneur', label: 'Entrepreneur' },
  { value: 'Consultant', label: 'Consultant' },
];

const PREVIEW_OPTIONS: Array<{ id: PreviewMode; label: string }> = [
  { id: 'interactive', label: 'Interactive' },
  { id: 'validation_422', label: 'Validation (422)' },
  { id: 'rate_limit_429', label: 'Rate Limit (429)' },
  { id: 'loading', label: 'Loading' },
  { id: 'disabled', label: 'Disabled' },
  { id: 'success', label: 'Success' },
  { id: 'offline', label: 'Offline' },
];

const INITIAL_DRAFT: RegistrationFormDraft = {
  email: '',
  firstName: '',
  lastName: '',
  phoneNumber: '',
  hasDifferentWhatsapp: false,
  whatsappNumber: '',
  gender: null,
  dob: '',
  selectedCategories: [],
  district: '',
  occupation: '',
  company: '',
  eduInstitute: '',
  awarenessChannel: '',
};

const PREVIEW_VALIDATION_ERRORS: FieldErrors = {
  email: 'Enter a valid email address.',
  phoneNumber: 'Enter your phone number.',
};

function countFilledOptionalFields(draft: RegistrationFormDraft): number {
  let count = 0;
  if (draft.gender) count += 1;
  if (draft.dob.trim()) count += 1;
  if (draft.selectedCategories.length > 0) count += 1;
  if (draft.district.trim()) count += 1;
  if (draft.occupation.trim()) count += 1;
  if (draft.company.trim()) count += 1;
  if (draft.eduInstitute.trim()) count += 1;
  if (draft.awarenessChannel.trim()) count += 1;
  return count;
}

function validateDraft(draft: RegistrationFormDraft): FieldErrors {
  const errors: FieldErrors = {};
  if (!draft.firstName.trim()) {
    errors.firstName = 'Enter your first name.';
  }
  if (!draft.lastName.trim()) {
    errors.lastName = 'Enter your last name.';
  }
  const email = draft.email.trim();
  if (!email) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  const phone = draft.phoneNumber.trim();
  if (!phone) {
    errors.phoneNumber = 'Enter your phone number.';
  } else if (!/\d/.test(phone)) {
    errors.phoneNumber = 'Enter a valid phone number.';
  }
  const dob = draft.dob.trim();
  if (dob && !DOB_PATTERN.test(dob)) {
    errors.dob = 'Use YYYY-MM-DD format.';
  }
  return errors;
}

function RequiredMark() {
  return (
    <>
      {' '}
      <span className="text-accent font-semibold" aria-hidden="true">
        *
      </span>
      <span className="sr-only"> (required)</span>
    </>
  );
}

export function AuthRegisterScreen() {
  const {
    pendingRegistration,
    requestRegistration,
    clearPendingRegistration,
    authLoading,
    authError,
    clearAuthError,
  } = useAuth();
  const { viewportPreset, stateOverride, showToast } = useLab();
  const vp = useViewportClasses(viewportPreset);
  const navigate = useNavigate();

  const [draft, setDraft] = useState<RegistrationFormDraft>(
    () => pendingRegistration ?? INITIAL_DRAFT,
  );
  const [optionalOpen, setOptionalOpen] = useState<boolean>(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [previewMode, setPreviewMode] = useState<PreviewMode>('interactive');
  const [submittedSuccessEmail, setSubmittedSuccessEmail] = useState<
    string | null
  >(null);

  const submittingRef = useRef(false);

  const isGlobalLoading = stateOverride === 'loading';
  const isGlobalOffline =
    stateOverride === 'error_offline' ||
    stateOverride === 'error_offline_nocache';
  const isGlobal422 = stateOverride === 'error_422';

  const isSubmitting = authLoading || previewMode === 'loading' || isGlobalLoading;
  const isDisabledState = previewMode === 'disabled';
  const isFormDisabled = isSubmitting || isDisabledState;

  const activeFieldErrors: FieldErrors =
    previewMode === 'validation_422'
      ? { ...PREVIEW_VALIDATION_ERRORS, ...fieldErrors }
      : fieldErrors;

  const optionalCount = countFilledOptionalFields(draft);
  const whatsappMatchesPhone =
    draft.hasDifferentWhatsapp &&
    draft.whatsappNumber.trim().length > 0 &&
    draft.whatsappNumber.trim() === draft.phoneNumber.trim();

  const twoColClass = vp.isMobile
    ? 'grid grid-cols-1 gap-4'
    : 'grid grid-cols-1 sm:grid-cols-2 gap-4';

  const updateField = <K extends keyof RegistrationFormDraft>(
    key: K,
    value: RegistrationFormDraft[K],
  ) => {
    if (authError) clearAuthError();
    if (submittedSuccessEmail) setSubmittedSuccessEmail(null);
    if (previewMode !== 'interactive' && previewMode !== 'loading' && previewMode !== 'disabled') {
      setPreviewMode('interactive');
    }
    if (key in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof FieldErrors];
        return next;
      });
    }
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleToggleGender = (gender: MemberGender) => {
    updateField('gender', draft.gender === gender ? null : gender);
  };

  const handleToggleCategory = (category: MemberCategory) => {
    const exists = draft.selectedCategories.includes(category);
    const next = exists
      ? draft.selectedCategories.filter((item) => item !== category)
      : [...draft.selectedCategories, category];
    updateField('selectedCategories', next);
  };

  const handleBackToSignIn = () => {
    clearAuthError();
    clearPendingRegistration();
    navigate('/auth');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isFormDisabled) return;

    const errors = validateDraft(draft);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (errors.dob) {
        setOptionalOpen(true);
      }
      return;
    }

    submittingRef.current = true;
    setFieldErrors({});
    setPreviewMode('interactive');

    try {
      const normalizedDraft: RegistrationFormDraft = {
        ...draft,
        email: draft.email.trim().toLowerCase(),
        firstName: draft.firstName.trim(),
        lastName: draft.lastName.trim(),
        phoneNumber: draft.phoneNumber.trim(),
        whatsappNumber: draft.hasDifferentWhatsapp
          ? draft.whatsappNumber.trim()
          : '',
      };

      const ok = await requestRegistration(normalizedDraft);
      if (ok) {
        setSubmittedSuccessEmail(normalizedDraft.email);
        showToast('Verification code sent to your email', 'info');
        navigate('/auth/otp');
      }
    } finally {
      submittingRef.current = false;
    }
  };

  const renderBanner = () => {
    if (previewMode === 'success' || submittedSuccessEmail) {
      const targetEmail =
        submittedSuccessEmail || draft.email.trim() || 'new.member@kroo.test';
      return (
        <AlertBanner tone="success" title="Verification code sent">
          <span>
            We sent a 6-digit code to <strong>{targetEmail}</strong>. Enter the
            code to finish creating your account.
          </span>
          <div className="mt-2.5">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('/auth/otp')}
            >
              Enter verification code
            </Button>
          </div>
        </AlertBanner>
      );
    }

    if (previewMode === 'rate_limit_429') {
      return (
        <AlertBanner tone="warning" title="Too many attempts">
          Too many registration requests right now. Wait a moment before trying
          again.
        </AlertBanner>
      );
    }

    if (previewMode === 'offline' || isGlobalOffline) {
      return (
        <AlertBanner
          tone="error"
          title="Connection unavailable"
          icon={<IconWifiOff size={16} className="shrink-0 mt-0.5" />}
        >
          Unable to reach KROO right now. Your details are still here — check
          your connection and try again.
        </AlertBanner>
      );
    }

    if (previewMode === 'validation_422' || isGlobal422) {
      return (
        <AlertBanner tone="error" title="Check your details">
          One or more fields are missing or invalid. Review the highlighted
          fields and try again.
        </AlertBanner>
      );
    }

    if (authError) {
      const isRateLimited = /too many/i.test(authError);
      return (
        <AlertBanner tone={isRateLimited ? 'warning' : 'error'}>
          {authError}
        </AlertBanner>
      );
    }

    return null;
  };

  const banner = renderBanner();

  return (
    <main className="min-h-[calc(100vh-50px)] bg-canvas relative overflow-hidden flex flex-col items-center justify-center px-4 sm:px-6 py-8 pb-12">
      <KrooPatternOverlay variant="open" opacity={0.08} />

      <div className="relative z-10 w-full max-w-[540px] flex flex-col gap-5">
        {/* Top bar matching AuthOtpScreen */}
        <div className="flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<IconArrowLeft size={16} />}
            disabled={isSubmitting}
            onClick={handleBackToSignIn}
          >
            Sign in
          </Button>
          <KrooLogo variant="primary" height={24} />
        </div>

        <Card
          variant="elevated"
          className={vp.isMobile ? 'p-5' : 'p-6 sm:p-8'}
        >
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-ink leading-tight">
              Create your KROO account
            </h1>
            <p className="text-sm text-ink-secondary mt-1.5 leading-relaxed">
              Enter your details to receive a 6-digit verification code by
              email. Optional profile details can be added now or skipped.
            </p>
            <p className="text-xs text-ink-muted mt-2">
              Fields marked with <RequiredMark /> are required.
            </p>
          </div>

          <form
            onSubmit={(e) => void handleSubmit(e)}
            className="flex flex-col gap-6"
            noValidate
          >
            {/* Section 1: Essential Details (Required + Conditional WhatsApp) */}
            <section
              aria-labelledby="register-essential-heading"
              className="flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-token-subtle">
                <h2
                  id="register-essential-heading"
                  className="text-sm font-bold text-ink"
                >
                  Essential details
                </h2>
                <Badge tone="accent">Required</Badge>
              </div>

              <div className={twoColClass}>
                <Input
                  label="First name"
                  type="text"
                  value={draft.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  onClear={() => updateField('firstName', '')}
                  clearLabel="Clear first name"
                  placeholder="First name"
                  error={activeFieldErrors.firstName}
                  disabled={isFormDisabled}
                  required
                  aria-required="true"
                  autoComplete="given-name"
                />
                <Input
                  label="Last name"
                  type="text"
                  value={draft.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  onClear={() => updateField('lastName', '')}
                  clearLabel="Clear last name"
                  placeholder="Last name"
                  error={activeFieldErrors.lastName}
                  disabled={isFormDisabled}
                  required
                  aria-required="true"
                  autoComplete="family-name"
                />
              </div>

              <Input
                label="Email address"
                type="email"
                inputMode="email"
                value={draft.email}
                onChange={(e) => updateField('email', e.target.value)}
                onClear={() => updateField('email', '')}
                clearLabel="Clear email address"
                placeholder="name@example.com"
                leftIcon={<IconMail size={16} />}
                hint="We will send your 6-digit verification code here."
                error={activeFieldErrors.email}
                disabled={isFormDisabled}
                required
                aria-required="true"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
              />

              <Input
                label="Phone number"
                type="tel"
                inputMode="tel"
                value={draft.phoneNumber}
                onChange={(e) => updateField('phoneNumber', e.target.value)}
                onClear={() => updateField('phoneNumber', '')}
                clearLabel="Clear phone number"
                placeholder="+20 10 0000 0000"
                hint="Outside Egypt? Start with + and your country code."
                error={activeFieldErrors.phoneNumber}
                disabled={isFormDisabled}
                required
                aria-required="true"
                autoComplete="tel"
              />

              {/* Conditional WhatsApp number */}
              <div className="rounded-token-md bg-surface-subtle border border-token-subtle px-3.5 py-2 flex flex-col gap-3">
                <Switch
                  label="Different WhatsApp number"
                  description="Optional · Turn on only if your WhatsApp differs from your phone."
                  checked={draft.hasDifferentWhatsapp}
                  disabled={isFormDisabled}
                  onChange={(checked) => {
                    updateField('hasDifferentWhatsapp', checked);
                    if (!checked) {
                      updateField('whatsappNumber', '');
                    }
                  }}
                />

                {draft.hasDifferentWhatsapp && (
                  <div className="pb-2">
                    <Input
                      label="WhatsApp number (optional)"
                      type="tel"
                      inputMode="tel"
                      value={draft.whatsappNumber}
                      onChange={(e) =>
                        updateField('whatsappNumber', e.target.value)
                      }
                      onClear={() => updateField('whatsappNumber', '')}
                      clearLabel="Clear WhatsApp number"
                      placeholder="+20 11 0000 0000"
                      hint={
                        whatsappMatchesPhone
                          ? 'Matches your phone number, so it will not be sent separately.'
                          : 'Included only when it differs from your phone number.'
                      }
                      disabled={isFormDisabled}
                      autoComplete="tel"
                    />
                  </div>
                )}
              </div>
            </section>

            {/* Section 2: Progressive Disclosure Optional Profile Details */}
            <DisclosureSection
              title="Optional profile details"
              description="About you, work or study, and how you found KROO"
              badgeLabel={
                optionalCount > 0 ? `${optionalCount} added` : 'Optional'
              }
              badgeTone={optionalCount > 0 ? 'info' : 'neutral'}
              open={optionalOpen}
              onToggle={() => setOptionalOpen((prev) => !prev)}
              disabled={isFormDisabled}
            >
              {/* Subsection 2a: About you */}
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
                  About you
                </h3>

                <ChoiceGroup
                  label="Gender"
                  optional
                  mode="single"
                  options={GENDER_OPTIONS}
                  selected={draft.gender ? [draft.gender] : []}
                  onToggle={handleToggleGender}
                  disabled={isFormDisabled}
                  hint="Tap again to clear selection."
                />

                <div className={twoColClass}>
                  <Input
                    label="Date of birth (optional)"
                    type="date"
                    value={draft.dob}
                    onChange={(e) => updateField('dob', e.target.value)}
                    hint="Format: YYYY-MM-DD"
                    error={activeFieldErrors.dob}
                    disabled={isFormDisabled}
                    autoComplete="bday"
                  />
                  <Input
                    label="District (optional)"
                    type="text"
                    value={draft.district}
                    onChange={(e) => updateField('district', e.target.value)}
                    onClear={() => updateField('district', '')}
                    clearLabel="Clear district"
                    placeholder="e.g. Heliopolis, Maadi"
                    disabled={isFormDisabled}
                  />
                </div>
              </div>

              {/* Subsection 2b: Work & study */}
              <div className="flex flex-col gap-4 pt-4 border-t border-token-subtle">
                <h3 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
                  Work &amp; study
                </h3>

                <ChoiceGroup
                  label="Category"
                  optional
                  mode="multiple"
                  options={CATEGORY_OPTIONS}
                  selected={draft.selectedCategories}
                  onToggle={handleToggleCategory}
                  disabled={isFormDisabled}
                  hint="Visual preview of documented options. Exact API JSON format (single vs. array) is unresolved and not serialized yet."
                />

                <div className={twoColClass}>
                  <Input
                    label="Occupation (optional)"
                    type="text"
                    value={draft.occupation}
                    onChange={(e) => updateField('occupation', e.target.value)}
                    onClear={() => updateField('occupation', '')}
                    clearLabel="Clear occupation"
                    placeholder="e.g. Product designer"
                    disabled={isFormDisabled}
                  />
                  <Input
                    label="Company (optional)"
                    type="text"
                    value={draft.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    onClear={() => updateField('company', '')}
                    clearLabel="Clear company"
                    placeholder="Company or studio"
                    disabled={isFormDisabled}
                  />
                </div>

                <Input
                  label="Educational institute (optional)"
                  type="text"
                  value={draft.eduInstitute}
                  onChange={(e) => updateField('eduInstitute', e.target.value)}
                  onClear={() => updateField('eduInstitute', '')}
                  clearLabel="Clear educational institute"
                  placeholder="University or school"
                  disabled={isFormDisabled}
                />
              </div>

              {/* Subsection 2c: Discovery */}
              <div className="flex flex-col gap-4 pt-4 border-t border-token-subtle">
                <h3 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
                  Discovery
                </h3>

                <Input
                  label="Awareness channel (optional)"
                  type="text"
                  value={draft.awarenessChannel}
                  onChange={(e) =>
                    updateField('awarenessChannel', e.target.value)
                  }
                  onClear={() => updateField('awarenessChannel', '')}
                  clearLabel="Clear awareness channel"
                  placeholder="e.g. Instagram, Google"
                  hint="How you found out about KROO."
                  disabled={isFormDisabled}
                />
              </div>
            </DisclosureSection>

            {banner}

            <div className="flex flex-col gap-2.5">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={isSubmitting}
                disabled={isFormDisabled}
              >
                Create account
              </Button>
              <p className="text-xs text-ink-muted text-center leading-relaxed">
                Your membership is created after email verification. New members
                start with 0 points.
              </p>
            </div>
          </form>

          <div className="mt-5 pt-4 border-t border-token-subtle flex flex-col items-center gap-2">
            <p className="text-xs text-ink-secondary">
              Already have a KROO membership?{' '}
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleBackToSignIn}
                className="text-accent font-semibold min-h-[44px] sm:min-h-[36px] px-1 hover:underline disabled:text-disabled disabled:no-underline"
              >
                Sign in
              </button>
            </p>
            <p className="flex items-center justify-center gap-1.5 text-xs text-ink-muted">
              <IconShield size={13} />
              <span>Your account is protected.</span>
            </p>
          </div>
        </Card>

        {/* Quiet Design Lab preview strip outside the auth card */}
        <div className="flex flex-col items-center gap-2.5">
          <SampleDataBanner label="Design Lab preview · Category JSON format unresolved" />

          <div
            role="group"
            aria-label="Preview registration states"
            className="flex flex-wrap justify-center gap-1.5"
          >
            {PREVIEW_OPTIONS.map((opt) => {
              const active = previewMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    clearAuthError();
                    setSubmittedSuccessEmail(null);
                    setPreviewMode(opt.id);
                    if (opt.id !== 'validation_422') {
                      setFieldErrors({});
                    }
                  }}
                  className={[
                    'min-h-[36px] px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors',
                    active
                      ? 'bg-surface-dark text-on-dark border-surface-dark'
                      : 'bg-surface text-ink-secondary border-token-default hover:border-token-strong hover:text-ink',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              );
            })}
            <button
              type="button"
              aria-pressed={optionalOpen}
              onClick={() => setOptionalOpen((prev) => !prev)}
              className={[
                'min-h-[36px] px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors',
                optionalOpen
                  ? 'bg-surface-tint text-accent border-token-accent'
                  : 'bg-surface text-ink-secondary border-token-default hover:border-token-strong hover:text-ink',
              ].join(' ')}
            >
              {optionalOpen ? 'Hide optional' : 'Expand optional'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
