import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useAuth } from '../../context/authState';
import { useLab } from '../../context/labState';
import { getInitials } from '../../lib/formatters';
import { Link } from '../../lib/router';
import { useNavigate } from '../../lib/routerState';
import { KrooLogo } from '../brand/BrandAssets';
import { IconCalendar, IconClose, IconCoffee, IconGift, IconHome, IconMenu, IconSignOut, IconUser } from '../icons/Icons';

type NavKey = 'home' | 'rewards' | 'cafe' | 'bookings' | 'account';

interface NavEntry {
  key: NavKey;
  to: string;
  label: string;
  icon: (props: { size?: number }) => ReactNode;
}

const NAV_ITEMS: NavEntry[] = [
  { key: 'home', to: '/', label: 'Home', icon: (p) => <IconHome {...p} /> },
  { key: 'rewards', to: '/rewards', label: 'Rewards', icon: (p) => <IconGift {...p} /> },
  { key: 'cafe', to: '/cafe', label: 'Café', icon: (p) => <IconCoffee {...p} /> },
  { key: 'bookings', to: '/bookings', label: 'Bookings', icon: (p) => <IconCalendar {...p} /> },
  { key: 'account', to: '/account', label: 'Account', icon: (p) => <IconUser {...p} /> },
];

export function AppShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const { me, signOut } = useAuth();
  const { pathname, viewportPreset, showToast } = useLab();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement | null>(null);

  const isMobilePreset =
    viewportPreset === 'mobile' ||
    viewportPreset === 'mobile-sm' ||
    viewportPreset === 'mobile-lg';
  const isTabletPreset = viewportPreset === 'tablet';
  const isDesktopPreset = viewportPreset === 'desktop' || viewportPreset === 'laptop';

  const isActive = (key: NavKey) => {
    if (key === 'home') return pathname === '/' || pathname === '/activity';
    if (key === 'cafe') return pathname === '/cafe' || pathname.startsWith('/cafe/product/');
    return pathname === `/${key}`;
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const panel = drawerRef.current;
    const closeBtn = panel?.querySelector<HTMLElement>('button[aria-label="Close navigation menu"]');
    closeBtn?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setDrawerOpen(false);
        drawerTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const handleSignOut = async () => {
    await signOut();
    setDrawerOpen(false);
    showToast('Signed out of KROO Loyalty', 'info');
    navigate('/auth');
  };

  const sidebarVisibility =
    isMobilePreset || isTabletPreset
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

  const bottomNavPosition =
    viewportPreset === 'auto' ? 'fixed bottom-0 inset-x-0 z-30' : 'sticky bottom-0 z-20';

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
    <div className="flex min-h-[calc(100vh-50px)] bg-canvas relative">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Desktop & Laptop Left Sidebar — 5 Main Destinations */}
      <aside
        aria-label="Member navigation"
        className={`${sidebarVisibility} w-[248px] shrink-0 bg-surface border-r border-token-subtle flex-col py-6 px-4 gap-6`}
      >
        <div className="px-2 py-1">
          <Link to="/" aria-label="KROO Home" className="inline-flex items-center py-1">
            <KrooLogo variant="primary" height={26} />
          </Link>
        </div>

        <nav aria-label="Main navigation" className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.key);
            return (
              <Link
                key={item.key}
                to={item.to}
                className={`relative flex items-center gap-3 min-h-[44px] px-3.5 py-2.5 rounded-token-md text-sm w-full transition-colors ${
                  active
                    ? 'bg-surface-tint text-accent font-semibold'
                    : 'text-ink-secondary font-medium hover:bg-canvas hover:text-ink'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {active && (
                  <span
                    className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-accent-primary"
                    aria-hidden="true"
                  />
                )}
                {item.icon({ size: 18 })}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-token-subtle pt-3.5">
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="flex items-center gap-3 min-h-[44px] px-3.5 py-2.5 rounded-[10px] text-sm font-medium text-ink-muted hover:bg-canvas hover:text-ink w-full text-left transition-colors"
          >
            <IconSignOut size={18} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Top Header */}
        <header
          className={`${mobileHeaderVisibility} items-center justify-between px-4 py-2.5 bg-canvas border-b border-token-subtle sticky top-0 z-20`}
        >
          <Link to="/" aria-label="KROO Home" className="inline-flex items-center min-h-[44px]">
            <KrooLogo variant="primary" height={20} />
          </Link>

          <Link
            to="/account"
            aria-label="Open Account"
            className="w-11 h-11 rounded-full bg-surface-dark text-on-dark text-xs font-bold inline-flex items-center justify-center"
          >
            {getInitials(me?.fullName ?? 'KROO Member')}
          </Link>
        </header>

        {/* Desktop & Tablet Topbar */}
        <header
          className={`${desktopTopbarVisibility} items-center justify-between gap-4 px-6 lg:px-8 pt-6 pb-3`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              ref={drawerTriggerRef}
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setDrawerOpen(true)}
              className={`${tabletMenuVisibility} w-11 h-11 rounded-[10px] bg-surface border border-token-subtle items-center justify-center shrink-0`}
            >
              <IconMenu size={18} />
            </button>
            <div className="min-w-0">
              <h1 className="text-2xl font-bold leading-tight text-ink truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-ink-secondary mt-0.5 truncate">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/account"
              className="inline-flex items-center gap-2 min-h-[44px] py-1 pl-1.5 pr-3 rounded-full bg-surface border border-token-subtle hover:bg-surface-subtle transition-colors"
            >
              <span className="w-[30px] h-[30px] rounded-full bg-surface-dark text-on-dark text-[11px] font-bold inline-flex items-center justify-center">
                {getInitials(me?.fullName ?? 'KROO')}
              </span>
              <span className="text-[13px] font-semibold text-ink">
                {me?.fullName ?? 'Account'}
              </span>
            </Link>
          </div>
        </header>

        {/* Screen Body */}
        <main
          id="main-content"
          tabIndex={-1}
          className={`w-full max-w-[1120px] mx-auto flex-1 outline-none ${
            isMobilePreset
              ? 'px-4 pt-4 pb-24'
              : 'px-4 pt-4 pb-24 md:px-6 md:pt-3 md:pb-12 lg:px-8'
          }`}
        >
          {/* Mobile Visible Page Heading */}
          <div className={`${mobileHeaderVisibility} flex-col mb-4`}>
            <h1 className="text-xl font-bold leading-tight text-ink">{title}</h1>
            {subtitle && (
              <p className="text-xs text-ink-secondary mt-0.5">{subtitle}</p>
            )}
          </div>

          {children}
        </main>

        {/* Mobile Fixed Bottom Navigation — 5 Destinations */}
        <nav
          aria-label="Mobile navigation"
          className={`${bottomNavVisibility} grid-cols-5 items-center h-[68px] bg-surface border-t border-token-default ${bottomNavPosition} px-1 py-1`}
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.key);
            return (
              <Link
                key={item.key}
                to={item.to}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 px-0.5 rounded-[10px] text-[11px] transition-colors ${
                  active
                    ? 'text-accent font-semibold bg-surface-tint/60'
                    : 'text-ink-muted font-medium hover:text-ink'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.icon({ size: 19 })}
                <span className="truncate max-w-full">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Tablet Slide-Over Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-backdrop flex justify-start z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setDrawerOpen(false);
              drawerTriggerRef.current?.focus();
            }
          }}
        >
          <div
            ref={drawerRef}
            className="w-[280px] h-full bg-surface p-5 flex flex-col gap-5 shadow-token-lg"
          >
            <div className="flex items-center justify-between">
              <KrooLogo variant="primary" height={24} />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setDrawerOpen(false);
                  drawerTriggerRef.current?.focus();
                }}
                className="w-11 h-11 rounded-full bg-surface-muted inline-flex items-center justify-center text-ink"
              >
                <IconClose size={16} />
              </button>
            </div>

            <nav aria-label="Tablet navigation" className="flex flex-col gap-1 flex-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.key);
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    onClick={() => setDrawerOpen(false)}
                    className={`relative flex items-center gap-3 min-h-[44px] px-3.5 py-2.5 rounded-token-md text-sm text-left w-full ${
                      active
                        ? 'bg-surface-tint text-accent font-semibold'
                        : 'text-ink-secondary font-medium hover:bg-canvas'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {active && (
                      <span
                        className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-accent-primary"
                        aria-hidden="true"
                      />
                    )}
                    {item.icon({ size: 18 })}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="flex items-center gap-3 min-h-[44px] px-3.5 py-2.5 rounded-[10px] text-sm font-medium text-ink-muted hover:bg-canvas w-full text-left"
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
