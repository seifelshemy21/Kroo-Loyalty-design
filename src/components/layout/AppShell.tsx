import { useState, type ReactNode } from 'react';
import { useAuth } from '../../context/authState';
import { useLab } from '../../context/labState';
import type { ScreenId } from '../../types/lab';
import { getInitials } from '../../utils/formatters';
import { KrooLogo } from '../brand/BrandAssets';
import {
  IconActivity,
  IconBell,
  IconCalendar,
  IconCard,
  IconClose,
  IconGift,
  IconHistory,
  IconMenu,
  IconOverview,
  IconReceipt,
  IconSignOut,
  IconTier,
  IconUser,
} from '../icons/Icons';
import { SampleDataBanner } from '../ui/StateViews';

interface NavEntry {
  id: ScreenId;
  label: string;
  shortLabel: string;
  icon: (props: { size?: number }) => ReactNode;
}

const NAV_ITEMS: NavEntry[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Home', icon: (p) => <IconOverview {...p} /> },
  { id: 'membership-card', label: 'Membership Card', shortLabel: 'Card', icon: (p) => <IconCard {...p} /> },
  { id: 'loyalty-tiers', label: 'Loyalty & Tiers', shortLabel: 'Tiers', icon: (p) => <IconTier {...p} /> },
  { id: 'points-history', label: 'Points History', shortLabel: 'History', icon: (p) => <IconHistory {...p} /> },
  { id: 'rewards', label: 'Rewards', shortLabel: 'Rewards', icon: (p) => <IconGift {...p} /> },
  { id: 'bookings', label: 'Bookings', shortLabel: 'Bookings', icon: (p) => <IconCalendar {...p} /> },
  { id: 'activity', label: 'Activity', shortLabel: 'Activity', icon: (p) => <IconActivity {...p} /> },
  { id: 'payments', label: 'Payments & Invoices', shortLabel: 'Payments', icon: (p) => <IconReceipt {...p} /> },
  { id: 'profile', label: 'Profile', shortLabel: 'Profile', icon: (p) => <IconUser {...p} /> },
];

const MOBILE_BOTTOM_IDS: ScreenId[] = [
  'overview',
  'membership-card',
  'rewards',
  'activity',
  'profile',
];

export function AppShell({
  title,
  subtitle,
  children,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const { me, signOut } = useAuth();
  const { activeScreen, viewportPreset, navigate, showToast } = useLab();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isMobilePreset = viewportPreset === 'mobile';
  const isTabletPreset = viewportPreset === 'tablet';
  const isDesktopPreset = viewportPreset === 'desktop' || viewportPreset === 'laptop';

  const isActive = (id: ScreenId) => {
    if (id === 'rewards' && activeScreen === 'redeem-preview') return true;
    return activeScreen === id;
  };

  const handleNav = (id: ScreenId) => {
    navigate(id);
    setDrawerOpen(false);
  };

  const handleSignOut = async () => {
    await signOut();
    setDrawerOpen(false);
    navigate('auth-email');
  };

  const mobileNavEntries = NAV_ITEMS.filter((n) => MOBILE_BOTTOM_IDS.includes(n.id));

  const sidebarVisibility = isMobilePreset || isTabletPreset
    ? 'hidden'
    : isDesktopPreset
      ? 'flex'
      : 'hidden lg:flex';

  const mobileHeaderVisibility = isMobilePreset
    ? 'flex'
    : isTabletPreset || isDesktopPreset
      ? 'hidden'
      : 'flex md:hidden';

  const desktopTopbarVisibility = isMobilePreset
    ? 'hidden'
    : isTabletPreset || isDesktopPreset
      ? 'flex'
      : 'hidden md:flex';

  const tabletMenuVisibility = isTabletPreset
    ? 'inline-flex'
    : isDesktopPreset
      ? 'hidden'
      : 'inline-flex lg:hidden';

  const bottomNavVisibility = isMobilePreset
    ? 'grid'
    : isTabletPreset || isDesktopPreset
      ? 'hidden'
      : 'grid md:hidden';

  return (
    <div className="flex min-h-[calc(100vh-50px)] bg-[#f4f1ed]">
      {/* Desktop & Laptop Left Sidebar */}
      <aside
        aria-label="Member navigation"
        className={`${sidebarVisibility} w-[248px] shrink-0 bg-white border-r border-[#141214]/10 flex-col py-6 px-4 gap-6`}
      >
        <div className="px-2.5 py-1">
          <button
            type="button"
            onClick={() => handleNav('overview')}
            aria-label="KROO Overview"
          >
            <KrooLogo variant="primary" height={26} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-sm text-left w-full transition-colors ${
                  active
                    ? 'bg-[#f8ebe5] text-[#a52517] font-semibold'
                    : 'text-[#534d4a] font-medium hover:bg-[#f4f1ed] hover:text-[#141214]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.icon({ size: 18 })}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[#141214]/10 pt-3.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-sm font-medium text-[#6f6864] hover:bg-[#f4f1ed] hover:text-[#141214] w-full text-left transition-colors"
          >
            <IconSignOut size={18} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Top Header */}
        <div
          className={`${mobileHeaderVisibility} items-center justify-between px-4 py-3.5 bg-[#f4f1ed] border-b border-[#141214]/10 sticky top-0 z-20`}
        >
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
              className="w-9 h-9 rounded-[10px] bg-white border border-[#141214]/10 inline-flex items-center justify-center"
            >
              <IconMenu size={18} />
            </button>
            <KrooLogo variant="primary" height={20} />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() =>
                showToast('No new front-desk notices at this time', 'info')
              }
              className="w-9 h-9 rounded-full bg-white border border-[#141214]/10 inline-flex items-center justify-center"
            >
              <IconBell size={17} />
            </button>
            <button
              type="button"
              aria-label="Open profile"
              onClick={() => handleNav('profile')}
              className="w-9 h-9 rounded-full bg-[#141214] text-[#f4f1ed] text-xs font-bold inline-flex items-center justify-center"
            >
              {getInitials(me?.fullName ?? 'KROO Member')}
            </button>
          </div>
        </div>

        {/* Desktop & Tablet Topbar */}
        <div
          className={`${desktopTopbarVisibility} items-center justify-between gap-4 px-6 lg:px-8 pt-5 pb-3`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setDrawerOpen(true)}
              className={`${tabletMenuVisibility} w-[38px] h-[38px] rounded-[10px] bg-white border border-[#141214]/10 items-center justify-center`}
            >
              <IconMenu size={18} />
            </button>
            <div>
              {title && (
                <h1 className="text-2xl font-bold leading-tight text-[#141214]">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-sm text-[#534d4a] mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <SampleDataBanner label="Sample member session" />
            <button
              type="button"
              aria-label="Notifications"
              onClick={() =>
                showToast('No new front-desk notices at this time', 'info')
              }
              className="w-[38px] h-[38px] rounded-full bg-white border border-[#141214]/10 inline-flex items-center justify-center hover:bg-[#faf8f5]"
            >
              <IconBell size={18} />
            </button>
            <button
              type="button"
              onClick={() => handleNav('profile')}
              className="inline-flex items-center gap-2 py-1 pl-1 pr-2.5 rounded-full bg-white border border-[#141214]/10 hover:bg-[#faf8f5]"
            >
              <span className="w-[30px] h-[30px] rounded-full bg-[#141214] text-[#f4f1ed] text-[11px] font-bold inline-flex items-center justify-center">
                {getInitials(me?.fullName ?? 'KROO')}
              </span>
              <span className="text-[13px] font-semibold text-[#141214]">
                {me?.fullName ?? 'Member'}
              </span>
            </button>
          </div>
        </div>

        {/* Screen Body */}
        <main
          className={`w-full max-w-[1120px] mx-auto flex-1 ${
            isMobilePreset
              ? 'px-4 pt-4 pb-24'
              : 'px-4 pt-4 pb-24 md:px-6 md:pt-3 md:pb-12 lg:px-8'
          }`}
        >
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <nav
          aria-label="Mobile navigation"
          className={`${bottomNavVisibility} grid-cols-5 items-center h-[68px] bg-white border-t border-[#141214]/15 sticky bottom-0 z-20 px-1.5 py-1`}
        >
          {mobileNavEntries.map((item) => {
            const active = isActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 px-0.5 rounded-[10px] text-[11px] ${
                  active
                    ? 'text-[#a52517] font-semibold'
                    : 'text-[#6f6864] font-medium'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.icon({ size: 19 })}
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tablet / Mobile Slide-Over Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-[#141214]/55 flex justify-start z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="w-[280px] h-full bg-white p-5 flex flex-col gap-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <KrooLogo variant="primary" height={24} />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-[#ece7e1] inline-flex items-center justify-center"
              >
                <IconClose size={16} />
              </button>
            </div>

            <nav className="flex flex-col gap-1 flex-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-sm text-left w-full ${
                      active
                        ? 'bg-[#f8ebe5] text-[#a52517] font-semibold'
                        : 'text-[#534d4a] font-medium hover:bg-[#f4f1ed]'
                    }`}
                  >
                    {item.icon({ size: 18 })}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-sm font-medium text-[#6f6864] hover:bg-[#f4f1ed] w-full text-left"
            >
              <IconSignOut size={18} />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
