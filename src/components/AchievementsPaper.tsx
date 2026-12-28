import {useEffect, useRef} from 'react';
import whitePaperImg from '../assets/images/white_paper.png';
import {ACHIEVEMENTS, STICKER_URLS} from '../profileData';
import {CardStickers, type StickerPlacement} from './PageStickers';

const CARD4_STICKERS: StickerPlacement[] = [
  {id: 'apple', src: STICKER_URLS.apple, alt: 'Apple sticker', className: 'cyra-stk-apple'},
  {id: 'dog', src: STICKER_URLS.dog, alt: 'Dog sticker', className: 'cyra-stk-dog'},
];

function clamp01(t: number): number {
  return Math.max(0, Math.min(1, t));
}

function easeOutCubic(t: number): number {
  const inv = 1 - clamp01(t);
  return 1 - inv * inv * inv;
}

export function AchievementsPaper() {
  const stageRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLElement>(null);

  // Subtle physical paper glide + settle animation as it slides in over Card 3
  useEffect(() => {
    let rafId = 0;
    let currentProgress = 0;
    let initialized = false;

    const portraitQuery = window.matchMedia('(orientation: portrait)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const tick = () => {
      rafId = 0;
      const stageEl = stageRef.current;
      const paperEl = paperRef.current;
      if (!stageEl || !paperEl) return;

      if (reducedMotionQuery.matches) {
        paperEl.style.transform = 'rotate(-2.4deg)';
        paperEl.style.opacity = '1';
        return;
      }

      const vh = window.visualViewport?.height ?? window.innerHeight;
      const isPortrait = portraitQuery.matches;
      const restTop = isPortrait ? vh * 0.4 : 0;
      const rect = stageEl.getBoundingClientRect();

      // Maps entry from bottom edge of viewport up to its resting position over Card 3
      const span = Math.max(180, vh - restTop);
      const raw = clamp01((vh - rect.top) / (span * 0.85));
      const target = easeOutCubic(raw);

      if (!initialized) {
        currentProgress = target;
        initialized = true;
      } else {
        currentProgress += (target - currentProgress) * 0.2;
      }

      if (Math.abs(target - currentProgress) > 0.002) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentProgress = target;
      }

      const liftY = (1 - currentProgress) * (isPortrait ? 26 : 42);
      const tiltDeg = -6.2 + currentProgress * 3.8; // settles cleanly at -2.4deg
      const scale = 0.96 + currentProgress * 0.04;
      const opacity = 0.84 + currentProgress * 0.16;

      paperEl.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0) rotate(${tiltDeg.toFixed(3)}deg) scale(${scale.toFixed(4)})`;
      paperEl.style.opacity = opacity.toFixed(3);
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule, {passive: true});
    window.visualViewport?.addEventListener('resize', schedule, {passive: true});
    portraitQuery.addEventListener('change', schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.visualViewport?.removeEventListener('resize', schedule);
      portraitQuery.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div ref={stageRef} className="cyra-awards-stage">
      <article ref={paperRef} className="cyra-awards-paper" aria-label="Achievements">
        {/* Physical paper grain & deckled edge backdrop */}
        <div className="cyra-paper-tex-clip" aria-hidden="true">
          <img
            src={whitePaperImg}
            alt=""
            className="cyra-paper-img select-none"
            loading="lazy"
            draggable={false}
          />
          <div className="cyra-paper-tint" />
        </div>

        <CardStickers items={CARD4_STICKERS} className="cyra-sticker-layer--paper" />

        <div className="cyra-awards-content">
          <header className="cyra-awards-header">
            <p className="cyra-awards-kicker font-mono">Selected Recognition</p>
            <h2 className="cyra-awards-heading font-display font-bold">
              <span className="cyra-highlight-marker text-[#083651]">Achievements</span>
            </h2>
          </header>

          <ol className="cyra-awards-list">
            {ACHIEVEMENTS.map((item) => (
              <li key={item.index} className="cyra-awards-row">
                <span className="cyra-awards-index font-mono tabular-nums" aria-hidden="true">
                  {item.index}
                </span>
                <div className="cyra-awards-body">
                  <p className="cyra-awards-title font-display font-bold">{item.title}</p>
                  {item.detail ? (
                    <p className="cyra-awards-detail font-sans italic">{item.detail}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </article>
    </div>
  );
}
