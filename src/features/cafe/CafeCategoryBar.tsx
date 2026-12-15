import { useCallback, useEffect, useRef, useState } from 'react';
import { IconChevronRight } from '../../components/icons/Icons';
import type { CafeCategory, CafeCategoryId } from '../../types/cafe';

export function CafeCategoryBar({
  categories,
  activeCategory,
  onChange,
}: {
  categories: CafeCategory[];
  activeCategory: CafeCategoryId;
  onChange: (next: CafeCategoryId) => void;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [overflowState, setOverflowState] = useState({ left: false, right: false });

  const updateOverflow = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setOverflowState({
      left: el.scrollLeft > 4,
      right: maxScroll - el.scrollLeft > 4,
    });
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(updateOverflow);
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') {
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new ResizeObserver(() => updateOverflow());
    observer.observe(el);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [categories, updateOverflow]);

  useEffect(() => {
    const activeEl = activeBtnRef.current;
    if (!activeEl || typeof activeEl.scrollIntoView !== 'function') return;
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    activeEl.scrollIntoView({
      inline: 'nearest',
      block: 'nearest',
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [activeCategory]);

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        onScroll={updateOverflow}
        role="group"
        aria-label="Café categories"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth pb-1 pr-6"
      >
        {categories.map((cat) => {
          const active = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              ref={active ? activeBtnRef : null}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(cat.id)}
              className={[
                'min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition duration-150 whitespace-nowrap shrink-0',
                active
                  ? 'bg-surface-dark text-on-dark border-surface-dark shadow-token-xs'
                  : 'bg-surface text-ink-secondary border-token-default hover:border-token-strong hover:text-ink',
              ].join(' ')}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {overflowState.left && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-canvas to-transparent"
        />
      )}

      {overflowState.right && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-canvas via-canvas/85 to-transparent flex items-center justify-end pr-0.5"
        >
          <span className="w-6 h-6 rounded-full bg-surface border border-token-subtle shadow-token-xs inline-flex items-center justify-center text-ink-muted">
            <IconChevronRight size={13} />
          </span>
        </div>
      )}
    </div>
  );
}
