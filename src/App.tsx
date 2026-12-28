import {RefObject, useCallback, useEffect, useRef, useState} from 'react';
import {
  CARD_SHAPE_MASKS,
  CARD_SHAPE_OUTLINES,
  HERO_ABOUT,
  HERO_MEDIA,
  STICKER_URLS,
} from './profileData';
import {AchievementsPaper} from './components/AchievementsPaper';
import {DigitalWhereabouts} from './components/DigitalWhereabouts';
import {ExperienceTimeline} from './components/ExperienceTimeline';
import {FolderCardSurface} from './components/FolderCardSurface';
import {FramerFooterHolder, FramerNavHolder} from './components/FramerHolders';
import {HeroBrushOverlay} from './components/HeroBrushOverlay';
import {CardStickers, type StickerPlacement} from './components/PageStickers';
import {ResilientImage} from './components/ResilientImage';
import {StickyCard} from './components/StickyCard';

const CARD1_STICKERS: StickerPlacement[] = [
  {id: 'pink-flower', src: STICKER_URLS.pinkFlower, alt: 'Pink flower sticker', className: 'cyra-stk-flower'},
  {id: 'light-star', src: STICKER_URLS.lightStar, alt: 'Light star sticker', className: 'cyra-stk-light-star'},
  {id: 'cloud', src: STICKER_URLS.cloud, alt: 'Cloud sticker', className: 'cyra-stk-cloud'},
];

const CARD2_STICKERS: StickerPlacement[] = [
  {id: 'yellow-star', src: STICKER_URLS.yellowStar, alt: 'Yellow star sticker', className: 'cyra-stk-yellow-star'},
  {id: 'purple-heart', src: STICKER_URLS.purpleHeart, alt: 'Purple heart sticker', className: 'cyra-stk-heart'},
  {id: 'blue-button', src: STICKER_URLS.blueButton, alt: 'Blue button sticker', className: 'cyra-stk-button'},
];

type ActiveSection =
  | 'about'
  | 'contact'
  | 'y2026'
  | 'y2025'
  | 'y2024'
  | 'y2023'
  | 'y2022'
  | 'awards';

const TIMELINE_YEARS = ['2026', '2025', '2024', '2023', '2022'] as const;
type TimelineYear = (typeof TIMELINE_YEARS)[number];

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('about');
  const [baseCardTop, setBaseCardTop] = useState<number>(0);
  const [tabOverlap, setTabOverlap] = useState<number>(0);

  const heroPanelRef = useRef<HTMLElement>(null);
  const heroAnchorRef = useRef<HTMLDivElement>(null);
  const contactAnchorRef = useRef<HTMLDivElement>(null);
  const timelineAnchorRef = useRef<HTMLDivElement>(null);
  const awardsAnchorRef = useRef<HTMLDivElement>(null);

  const footerRef = useRef<HTMLElement>(null);
  const yearAnchorRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const yearLabelAnchorRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const overlayNavRef = useRef<HTMLElement>(null);
  const activeSectionRef = useRef<ActiveSection>('about');
  activeSectionRef.current = activeSection;
  const manualLockRef = useRef<{section: ActiveSection; until: number} | null>(null);

  // Portrait: hero is top 40dvh, Card 1 sticks at 40dvh; Cards 2 & 3 rise by exact
  // folder tab height + extra nudge (7.98vw + 3.1dvh) so their tabs overlap higher
  // into the In Profile hero card.
  // Landscape: hero is left 40%, ALL cards stick at top = 0 filling right 60%.
  useEffect(() => {
    const portraitQuery = window.matchMedia('(orientation: portrait)');

    const updateDeckOffset = () => {
      const w = window.visualViewport?.width ?? window.innerWidth;
      const h = window.visualViewport?.height ?? window.innerHeight;
      if (portraitQuery.matches) {
        setBaseCardTop(Math.round(h * 0.4));
        setTabOverlap(Math.round(w * (271 / 3398) + h * 0.031));
      } else {
        setBaseCardTop(0);
        setTabOverlap(0);
      }
    };

    updateDeckOffset();
    window.addEventListener('resize', updateDeckOffset, {passive: true});
    window.visualViewport?.addEventListener('resize', updateDeckOffset, {passive: true});
    portraitQuery.addEventListener('change', updateDeckOffset);
    return () => {
      window.removeEventListener('resize', updateDeckOffset);
      window.visualViewport?.removeEventListener('resize', updateDeckOffset);
      portraitQuery.removeEventListener('change', updateDeckOffset);
    };
  }, []);

  // Track active section across About, Contact, 2026-2022, and Awards,
  // and disable pointer-events on fixed index nav once CyraFooter glides over it.
  useEffect(() => {
    let rafId = 0;
    const portraitQuery = window.matchMedia('(orientation: portrait)');

    const updateScrollState = () => {
      rafId = 0;
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const scrollY = window.scrollY;
      const portrait = portraitQuery.matches;

      const folderStickTop = baseCardTop - tabOverlap;
      const contactTop = contactAnchorRef.current
        ? contactAnchorRef.current.getBoundingClientRect().top + scrollY - folderStickTop
        : vh * 0.92;
      const timelineTop = timelineAnchorRef.current
        ? timelineAnchorRef.current.getBoundingClientRect().top + scrollY - folderStickTop
        : vh * 1.92;
      const awardsTop = awardsAnchorRef.current
        ? awardsAnchorRef.current.getBoundingClientRect().top + scrollY - baseCardTop
        : vh * 4.5;
      const footerTop = footerRef.current
        ? footerRef.current.getBoundingClientRect().top
        : vh * 10;
      const navRect = overlayNavRef.current?.getBoundingClientRect();

      const yearCenters: Record<TimelineYear, number> = {
        '2026': yearLabelAnchorRefs.current['2026']?.getBoundingClientRect().top ?? vh * 10,
        '2025': yearLabelAnchorRefs.current['2025']?.getBoundingClientRect().top ?? vh * 10,
        '2024': yearLabelAnchorRefs.current['2024']?.getBoundingClientRect().top ?? vh * 10,
        '2023': yearLabelAnchorRefs.current['2023']?.getBoundingClientRect().top ?? vh * 10,
        '2022': yearLabelAnchorRefs.current['2022']?.getBoundingClientRect().top ?? vh * 10,
      };

      const footerCoversNav = navRect ? footerTop <= navRect.bottom : false;
      const span = Math.max(240, vh - baseCardTop);
      const focalCenter = portrait ? vh * 0.7 : vh * 0.5;
      let nextActive: ActiveSection = 'about';

      if (scrollY >= awardsTop - span * 0.45) {
        nextActive = 'awards';
      } else if (scrollY >= timelineTop - span * 0.45) {
        let closestYear: TimelineYear = '2026';
        let bestDist = Infinity;
        TIMELINE_YEARS.forEach((yr) => {
          const dist = Math.abs(yearCenters[yr] - focalCenter);
          if (dist < bestDist) {
            bestDist = dist;
            closestYear = yr;
          }
        });
        nextActive = `y${closestYear}` as ActiveSection;
      } else if (scrollY >= contactTop - span * 0.45) {
        nextActive = 'contact';
      }

      if (overlayNavRef.current) {
        overlayNavRef.current.style.pointerEvents = footerCoversNav ? 'none' : 'auto';
      }

      if (manualLockRef.current && Date.now() < manualLockRef.current.until) {
        return;
      }
      manualLockRef.current = null;

      if (nextActive !== activeSectionRef.current) {
        activeSectionRef.current = nextActive;
        setActiveSection(nextActive);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    const clearManualLock = () => {
      manualLockRef.current = null;
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    window.addEventListener('wheel', clearManualLock, {passive: true});
    window.addEventListener('touchstart', clearManualLock, {passive: true});
    window.addEventListener('scrollend', clearManualLock, {passive: true});
    window.visualViewport?.addEventListener('resize', onScroll, {passive: true});
    portraitQuery.addEventListener('change', onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', clearManualLock);
      window.removeEventListener('touchstart', clearManualLock);
      window.removeEventListener('scrollend', clearManualLock);
      window.visualViewport?.removeEventListener('resize', onScroll);
      portraitQuery.removeEventListener('change', onScroll);
    };
  }, [baseCardTop, tabOverlap]);

  const scrollToAnchor = useCallback(
    (ref: RefObject<HTMLDivElement | null>, topOffset = 0) => {
      if (!ref.current) return;
      const targetY = Math.max(
        0,
        ref.current.getBoundingClientRect().top + window.scrollY - topOffset,
      );
      window.scrollTo({top: targetY, behavior: 'smooth'});
    },
    [],
  );

  const scrollToYear = useCallback((year: TimelineYear) => {
    const labelEl = yearLabelAnchorRefs.current[year];
    const groupEl = yearAnchorRefs.current[year];
    const targetEl = labelEl ?? groupEl;
    if (!targetEl) return;

    const vh = window.visualViewport?.height ?? window.innerHeight;
    const portrait = window.matchMedia('(orientation: portrait)').matches;
    const focalCenter = portrait ? vh * 0.7 : vh * 0.5;
    const rect = targetEl.getBoundingClientRect();
    const targetY = Math.max(
      0,
      rect.top + rect.height * 0.5 + window.scrollY - focalCenter,
    );
    window.scrollTo({top: targetY, behavior: 'smooth'});
  }, []);

  type NavHoverKind = 'about' | 'contact' | 'year' | 'achievements';

  const selectSection = useCallback((section: ActiveSection, action: () => void) => {
    manualLockRef.current = {section, until: Date.now() + 900};
    activeSectionRef.current = section;
    setActiveSection(section);
    action();
  }, []);

  const navItems: {
    id: ActiveSection;
    label: string;
    isYear?: boolean;
    hoverKind: NavHoverKind;
    onClick: () => void;
  }[] = [
    {
      id: 'about',
      label: 'About',
      hoverKind: 'about',
      onClick: () => selectSection('about', () => window.scrollTo({top: 0, behavior: 'smooth'})),
    },
    {
      id: 'contact',
      label: 'Contact',
      hoverKind: 'contact',
      onClick: () =>
        selectSection('contact', () => scrollToAnchor(contactAnchorRef, baseCardTop - tabOverlap)),
    },
    {
      id: 'y2026',
      label: '2026',
      isYear: true,
      hoverKind: 'year',
      onClick: () => selectSection('y2026', () => scrollToYear('2026')),
    },
    {
      id: 'y2025',
      label: '2025',
      isYear: true,
      hoverKind: 'year',
      onClick: () => selectSection('y2025', () => scrollToYear('2025')),
    },
    {
      id: 'y2024',
      label: '2024',
      isYear: true,
      hoverKind: 'year',
      onClick: () => selectSection('y2024', () => scrollToYear('2024')),
    },
    {
      id: 'y2023',
      label: '2023',
      isYear: true,
      hoverKind: 'year',
      onClick: () => selectSection('y2023', () => scrollToYear('2023')),
    },
    {
      id: 'y2022',
      label: '2022',
      isYear: true,
      hoverKind: 'year',
      onClick: () => selectSection('y2022', () => scrollToYear('2022')),
    },
    {
      id: 'awards',
      label: 'Achievements',
      hoverKind: 'achievements',
      onClick: () => selectSection('awards', () => scrollToAnchor(awardsAnchorRef, baseCardTop)),
    },
  ];

  return (
    <div className="relative min-h-[100dvh] w-full bg-white text-[#111827]">
      {/* Top floating nav component holder for Framer (z:65) */}
      <FramerNavHolder />

      {/* ================================================================
          FIXED HERO OVERLAY (Heading + Index nav in a single flex column
          so they never overlap across any viewport size or orientation)
          Cards layer above this container as they glide over it.
          ================================================================ */}
      <header className="cyra-hero-overlay-shell" aria-label="Profile header and navigation">
        <div className="cyra-hero-inner-pad">
          <h1 className="cyra-overlay-heading font-display font-bold tracking-[-0.04em] leading-[0.88] whitespace-nowrap select-none text-[clamp(2.35rem,min(14vw,8.8dvh),7.25rem)] landscape:text-[clamp(2.25rem,min(7.25vw,15dvh),11.5rem)]">
            In Profile
          </h1>
          <nav
            ref={overlayNavRef}
            aria-label="Profile sections"
            className="cyra-index-nav cyra-overlay-nav"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  aria-current={isActive ? 'true' : undefined}
                  className={`cyra-nav-btn cyra-nav-btn--${item.hoverKind} rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f983b1] ${
                    item.isYear ? 'tabular-nums' : ''
                  } ${isActive ? 'is-active' : ''}`}
                >
                  <span className="cyra-nav-btn-inner">
                    <span className="cyra-nav-btn-text">{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="cyra-main relative">
        {/* ================================================================
            UNIFIED PINNED HERO BACKDROP (40% top portrait / 40% left landscape)
            With interactive watercolor brush reveal of Dreamy Midnight Star Portrait
            ================================================================ */}
        <aside ref={heroPanelRef} aria-label="In Profile hero portrait" className="cyra-hero-panel">
          <ResilientImage
            src={HERO_MEDIA.src}
            fallbackSrc={HERO_MEDIA.fallbackSrc}
            alt={HERO_MEDIA.alt}
            fetchPriority="high"
            className="cyra-hero-half-img select-none"
            fallbackClassName="bg-gradient-to-br from-[#050608] via-[#101216] to-[#050608]"
          />

          <HeroBrushOverlay panelRef={heroPanelRef} />

          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 h-full w-full bg-gradient-to-b from-black/32 via-black/14 to-black/42"
          />
        </aside>

        {/* ================================================================
            CARD DECK (60% bottom portrait / 60% right landscape)
            Card 1: About | Card 2: Contact | Card 3: Timeline | Card 4: Paper Awards
            ================================================================ */}
        <div className="cyra-deck-col">
          <div ref={heroAnchorRef} id="profile-hero" className="h-0 w-0" aria-hidden="true" />

          {/* CARD 1: ABOUT */}
          <StickyCard
            zIndexClass="cyra-z-card1"
            targetTop={baseCardTop}
            ariaLabel="About"
            className="cyra-card1-size w-full bg-white flex flex-col"
          >
            <div className="cyra-intro-pad relative w-full flex-1 bg-white flex flex-col">
              <CardStickers items={CARD1_STICKERS} />
              <div className="cyra-intro-shift relative z-20 w-full max-w-[34rem] lg:max-w-[36rem] xl:max-w-[38rem] 2xl:max-w-[42rem] mx-auto">
                <h2 className="cyra-statement-heading font-display font-bold text-[#102638] text-balance">
                  {HERO_ABOUT.heading}
                </h2>
                <p className="cyra-statement-body cyra-about-lead mt-3 sm:mt-4 text-[#102638] font-medium max-w-[42ch]">
                  {HERO_ABOUT.paragraph1}
                </p>
                <p className="cyra-statement-body mt-2.5 sm:mt-3.5 text-[#1c3245] max-w-[44ch]">
                  {HERO_ABOUT.paragraph2Before}
                  <mark className="cyra-highlight-marker text-[#102638] font-normal">
                    {HERO_ABOUT.paragraph2Highlight}
                  </mark>
                  {HERO_ABOUT.paragraph2After}
                </p>
              </div>
            </div>
          </StickyCard>

          <div ref={contactAnchorRef} id="contact-section" className="h-0 w-0" aria-hidden="true" />

          {/* CARD 2: DISCIPLINES & CONTACT (masked folder shape card_1_shape.png + outline) */}
          <StickyCard
            zIndexClass="cyra-z-card2"
            targetTop={baseCardTop - tabOverlap}
            ariaLabel="Disciplines and Contact"
            className="cyra-card2-size w-full bg-transparent flex flex-col"
          >
            <FolderCardSurface
              maskUrl={CARD_SHAPE_MASKS.card1}
              outlineUrl={CARD_SHAPE_OUTLINES.card1}
              color="#102638"
              variant="card2"
            />
            <CardStickers items={CARD2_STICKERS} />
            <DigitalWhereabouts />
          </StickyCard>

          <div ref={timelineAnchorRef} id="timeline-section" className="h-0 w-0" aria-hidden="true" />

          {/* CARD 3: TIMELINE OVER MASKED BLURRED PORTRAIT FOLDER (card_2_shape.png + outline) */}
          <StickyCard
            zIndexClass="cyra-z-card3"
            targetTop={baseCardTop - tabOverlap}
            ariaLabel="Experiences and Education Timeline"
            className="cyra-card3-tl w-full bg-transparent flex flex-col"
          >
            <ExperienceTimeline
              yearAnchorRefs={yearAnchorRefs}
              yearLabelAnchorRefs={yearLabelAnchorRefs}
            />
          </StickyCard>

          <div ref={awardsAnchorRef} id="awards-section" className="h-0 w-0" aria-hidden="true" />

          {/* CARD 4: TACTILE PAPER ACHIEVEMENTS RESTING OVER CARD 3 */}
          <StickyCard
            zIndexClass="cyra-z-card4"
            targetTop={baseCardTop}
            ariaLabel="Achievements"
            className="cyra-card4-size w-full bg-transparent flex flex-col pointer-events-none"
          >
            <AchievementsPaper />
          </StickyCard>

          {/* In-flow spacer extending .cyra-deck-col's CONTENT BOX by 100dvh so every
              sticky card stays strictly pinned while the footer glides up over them. */}
          <div className="cyra-footer-scroll-spacer" aria-hidden="true" />
        </div>
      </main>

      {/* Full-bleed footer component holder for Framer (z:60) */}
      <FramerFooterHolder sectionRef={footerRef} />
    </div>
  );
}
