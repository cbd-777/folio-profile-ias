import {ReactNode, useEffect, useRef, useState} from 'react';

interface StickyCardProps {
  children: ReactNode;
  className?: string;
  /** Desired sticky top offset in px when the card fits inside the viewport. */
  targetTop?: number;
  zIndexClass?: string;
  ariaLabel?: string;
}

/**
 * Sticky card that always fills the viewport gracefully while preventing tall
 * card content from getting clipped on shorter phones (e.g. 375x667) or
 * landscape tablets (e.g. 1133x744).
 */
export function StickyCard({
  children,
  className = '',
  targetTop = 0,
  zIndexClass = 'z-20',
  ariaLabel,
}: StickyCardProps) {
  const ref = useRef<HTMLElement>(null);
  const [computedTop, setComputedTop] = useState<number>(targetTop);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateTop = () => {
      const viewportH = window.visualViewport?.height ?? window.innerHeight;
      const cardH = el.getBoundingClientRect().height;
      // If card exceeds viewport height, shift sticky top negative so the user
      // can read down to the very bottom before the next card slides over it.
      const nextTop = cardH > viewportH - targetTop + 2 ? viewportH - cardH : targetTop;
      setComputedTop((prev) => (Math.abs(prev - nextTop) > 1 ? Math.round(nextTop) : prev));
    };

    updateTop();
    const ro = new ResizeObserver(updateTop);
    ro.observe(el);
    window.addEventListener('resize', updateTop, {passive: true});
    window.visualViewport?.addEventListener('resize', updateTop, {passive: true});

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateTop);
      window.visualViewport?.removeEventListener('resize', updateTop);
    };
  }, [targetTop]);

  return (
    <section
      ref={ref}
      aria-label={ariaLabel}
      style={{top: `${computedTop}px`}}
      className={`sticky ${zIndexClass} ${className}`}
    >
      {children}
    </section>
  );
}
