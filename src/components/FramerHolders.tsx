import type {ReactNode, RefObject} from 'react';

interface FramerNavHolderProps {
  children?: ReactNode;
}

export function FramerNavHolder({children}: FramerNavHolderProps) {
  return (
    <div
      className="cyra-top-pill-shell"
      data-framer-component-holder="floating-nav"
      aria-label="Floating navigation component holder for Framer"
    >
      <div className="cyra-framer-nav-wrap">
        {children ?? (
          <div className="cyra-framer-nav-holder" role="region" aria-label="Floating Nav Framer Slot">
            <svg
              className="cyra-framer-slot-icon"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 1.5L11.25 4.75L8 8L4.75 4.75L8 1.5ZM8 8L11.25 11.25L8 14.5L4.75 11.25L8 8ZM1.5 8L4.75 4.75L8 8L4.75 11.25L1.5 8ZM14.5 8L11.25 11.25L8 8L11.25 4.75L14.5 8Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
            <span className="cyra-framer-nav-label-full font-mono">
              Floating Nav · Framer Holder
            </span>
            <span className="cyra-framer-nav-label-short font-mono">Nav · Framer</span>
          </div>
        )}
      </div>
    </div>
  );
}

interface FramerFooterHolderProps {
  sectionRef?: RefObject<HTMLElement | null>;
  children?: ReactNode;
}

export function FramerFooterHolder({sectionRef, children}: FramerFooterHolderProps) {
  return (
    <section
      ref={(node) => {
        if (sectionRef && 'current' in sectionRef) {
          (sectionRef as {current: HTMLElement | null}).current = node;
        }
      }}
      id="footer-section"
      data-framer-component-holder="footer"
      className={`cyra-framer-footer-holder${children ? '' : ' cyra-framer-footer-holder--empty'}`}
      aria-label="Footer component holder for Framer"
    >
      {children ? (
        <div className="cyra-framer-footer-slot-inner">{children}</div>
      ) : (
        <div className="cyra-framer-footer-frame">
          <span className="cyra-framer-corner cyra-framer-corner--tl" aria-hidden="true" />
          <span className="cyra-framer-corner cyra-framer-corner--tr" aria-hidden="true" />
          <span className="cyra-framer-corner cyra-framer-corner--bl" aria-hidden="true" />
          <span className="cyra-framer-corner cyra-framer-corner--br" aria-hidden="true" />

          <div className="cyra-framer-footer-badge">
            <svg
              className="cyra-framer-footer-icon"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 2.5L16.75 7.25L12 12L7.25 7.25L12 2.5ZM12 12L16.75 16.75L12 21.5L7.25 16.75L12 12ZM2.5 12L7.25 7.25L12 12L7.25 16.75L2.5 12ZM21.5 12L16.75 16.75L12 12L16.75 7.25L21.5 12Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <p className="cyra-framer-footer-kicker font-mono">Framer Component Holder</p>
            <h2 className="cyra-framer-footer-title font-display font-bold">Footer Slot</h2>
            <p className="cyra-framer-footer-note font-mono">
              Insert Framer Footer component instance here
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
