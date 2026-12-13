import type { ViewportPreset } from '../types/lab';

export function useViewportClasses(preset: ViewportPreset) {
  const isMobile = preset === 'mobile';
  const isTablet = preset === 'tablet';
  const isDesktopLike = preset === 'desktop' || preset === 'laptop';

  return {
    isMobile,
    isTablet,
    isDesktopLike,

    grid2: isMobile
      ? 'grid grid-cols-1 gap-4'
      : 'grid grid-cols-1 gap-5 md:grid-cols-2',

    grid3: isMobile
      ? 'grid grid-cols-1 gap-4'
      : isTablet
        ? 'grid grid-cols-1 gap-4 sm:grid-cols-2'
        : 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3',

    grid4: isMobile
      ? 'grid grid-cols-1 gap-4'
      : isTablet
        ? 'grid grid-cols-1 gap-4 sm:grid-cols-2'
        : 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4',

    dashboardSplit:
      isMobile || isTablet
        ? 'grid grid-cols-1 gap-5 items-start'
        : 'grid grid-cols-1 gap-6 items-start lg:grid-cols-[minmax(0,1fr)_310px]',
  };
}
