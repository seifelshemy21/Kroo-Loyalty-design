import type { TierName } from './api';

export type ScreenId =
  | 'design-review'
  | 'design-system'
  | 'auth-email'
  | 'auth-otp'
  | 'overview'
  | 'membership-card'
  | 'loyalty-tiers'
  | 'points-history'
  | 'rewards'
  | 'redeem-preview'
  | 'bookings'
  | 'activity'
  | 'payments'
  | 'profile';

export type ViewportPreset = 'auto' | 'desktop' | 'laptop' | 'tablet' | 'mobile';

export type SamplePersonaId = 'nour' | 'karim' | 'salma' | 'omar';

export type LabStateOverride =
  | 'normal'
  | 'loading'
  | 'empty'
  | 'error_401'
  | 'error_403'
  | 'error_404'
  | 'error_422'
  | 'error_offline';

export type LatencyMode = 'realistic' | 'slow' | 'instant';

export interface SamplePersonaMeta {
  id: SamplePersonaId;
  email: string;
  fullName: string;
  branchName: string;
  tierName: TierName;
  summary: string;
}

export interface ToastNotice {
  id: string;
  tone: 'success' | 'info' | 'error';
  message: string;
}
