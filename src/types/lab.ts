import type { TierName } from './api';

export type ScreenId =
  | 'home'
  | 'rewards'
  | 'cafe'
  | 'cafe-product'
  | 'bookings'
  | 'account'
  | 'activity'
  | 'auth-email'
  | 'auth-register'
  | 'auth-otp'
  | 'design-review'
  | 'design-system';

export type ViewportPreset =
  | 'auto'
  | 'desktop'
  | 'laptop'
  | 'tablet'
  | 'mobile-lg'
  | 'mobile'
  | 'mobile-sm';

export type SamplePersonaId = 'nour' | 'karim' | 'salma' | 'omar';

export type LabStateOverride =
  | 'normal'
  | 'loading'
  | 'empty'
  | 'error_401'
  | 'error_403'
  | 'error_404'
  | 'error_422'
  | 'error_offline'
  | 'error_offline_nocache';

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
