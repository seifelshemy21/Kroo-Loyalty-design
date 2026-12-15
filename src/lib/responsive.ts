import type { ViewportPreset } from '../types/lab';

export function useViewportClasses(preset: ViewportPreset) {
  const isMobile =
    preset === 'mobile' || preset === 'mobile-sm' || preset === 'mobile-lg';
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

    cafeGrid: isMobile
      ? 'grid grid-cols-2 gap-2.5'
      : isTablet || preset === 'laptop'
        ? 'grid grid-cols-3 gap-3.5'
        : isDesktopLike
          ? 'grid grid-cols-4 gap-4'
          : 'grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 xl:gap-4',

    dashboardSplit:
      isMobile || isTablet
        ? 'grid grid-cols-1 gap-5 items-start'
        : 'grid grid-cols-1 gap-6 items-start lg:grid-cols-[minmax(0,1fr)_316px]',

    stackRow: isMobile
      ? 'flex flex-col gap-2.5'
      : 'flex flex-col sm:flex-row sm:items-center justify-between gap-2.5',

    detailGrid: isMobile
      ? 'grid grid-cols-1 gap-5 items-start'
      : 'grid grid-cols-1 md:grid-cols-2 gap-6 items-start',
  };
}
