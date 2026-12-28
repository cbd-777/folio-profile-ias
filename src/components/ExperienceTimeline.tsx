import {RefObject, useEffect, useRef} from 'react';
import {
  CARD_SHAPE_MASKS,
  CARD_SHAPE_OUTLINES,
  EXPERIENCE_TIMELINE,
  NEXT_CARD_MEDIA,
  STICKER_URLS,
} from '../profileData';
import {CardStickers, type StickerPlacement} from './PageStickers';
import {ResilientImage} from './ResilientImage';

const CARD3_STICKERS: StickerPlacement[] = [
  {
    id: 'boom',
    src: STICKER_URLS.boom,
    alt: 'Boom sticker',
    className: 'cyra-stk-boom',
  },
  {
    id: 'pencil',
    src: STICKER_URLS.pencil,
    alt: 'Pencil sticker',
    className: 'cyra-stk-pencil',
  },
];

interface ExperienceTimelineProps {
  yearAnchorRefs: RefObject<Record<string, HTMLDivElement | null>>;
  yearLabelAnchorRefs: RefObject<Record<string, HTMLSpanElement | null>>;
}

function clamp01(t: number): number {
  return Math.max(0, Math.min(1, t));
}

function smoothstep(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

export function ExperienceTimeline({
  yearAnchorRefs,
  yearLabelAnchorRefs,
}: ExperienceTimelineProps) {
  const bgFrameRef = useRef<HTMLDivElement>(null);
  const contentFrameRef = useRef<HTMLDivElement>(null);
  const bgWrapRef = useRef<HTMLDivElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const yearLabelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lineSegRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Keep Card 3's folder-mask cap aligned at exact source y=154..800 regardless of viewport height
  // on both the sticky backdrop frame and the sticky timeline content frame.
  useEffect(() => {
    const frame = bgFrameRef.current;
    if (!frame) return;

    const updateMaskMetrics = () => {
      const wFrame = frame.getBoundingClientRect().width;
      if (wFrame <= 0) return;
      const topOffsetPx = -wFrame * (154 / 4900);
      const fillStartPx = wFrame * (4166 / 4900) - 2;
      const topVal = `${topOffsetPx.toFixed(2)}px`;
      const fillVal = `${fillStartPx.toFixed(2)}px`;
      frame.style.setProperty('--exp-mask-y', topVal);
      frame.style.setProperty('--exp-mask-fill-y', fillVal);
      if (contentFrameRef.current) {
        contentFrameRef.current.style.setProperty('--exp-mask-y', topVal);
        contentFrameRef.current.style.setProperty('--exp-mask-fill-y', fillVal);
      }
      if (trackRef.current && spacerRef.current) {
        const trackH = trackRef.current.offsetHeight;
        if (trackH > 0) {
          spacerRef.current.style.height = `${Math.ceil(trackH)}px`;
        }
      }
    };

    updateMaskMetrics();
    const ro = new ResizeObserver(updateMaskMetrics);
    ro.observe(frame);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', updateMaskMetrics, {passive: true});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateMaskMetrics);
    };
  }, []);

  // Damped center-focus magnification + top/bottom edge fade + exact blurred hero split alignment
  useEffect(() => {
    let rafId = 0;
    const itemCurrent: number[] = [];
    const yearCurrent: number[] = [];
    let initialized = false;

    const portraitQuery = window.matchMedia('(orientation: portrait)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const tick = () => {
      rafId = 0;
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const isPortrait = portraitQuery.matches;
      const reduced = reducedMotionQuery.matches;

      const centerY = isPortrait ? vh * 0.7 : vh * 0.5;
      const falloff = Math.max(isPortrait ? 130 : 180, isPortrait ? vh * 0.25 : vh * 0.42);
      const topFadeStart = isPortrait ? vh * 0.42 : vh * 0.04;
      const topFadeEnd = isPortrait ? vh * 0.54 : vh * 0.16;
      const bottomFadeStart = vh * 0.89;
      const bottomFadeEnd = vh * 1.02;

      // === BATCHED READS ===
      const bgFrameTop = bgFrameRef.current
        ? bgFrameRef.current.getBoundingClientRect().top
        : 0;
      const spacerTop = spacerRef.current
        ? spacerRef.current.getBoundingClientRect().top
        : bgFrameTop;

      const itemTargets = itemRefs.current.map((el) => {
        if (!el) return {focus: 0, edgeAlpha: 1};
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height * 0.5;
        const focus = smoothstep(1 - Math.abs(mid - centerY) / falloff);

        let edgeAlpha = 1;
        if (mid < topFadeEnd) {
          edgeAlpha = smoothstep((mid - topFadeStart) / Math.max(1, topFadeEnd - topFadeStart));
        } else if (mid > bottomFadeStart) {
          edgeAlpha = smoothstep((bottomFadeEnd - mid) / Math.max(1, bottomFadeEnd - bottomFadeStart));
        }
        return {focus, edgeAlpha};
      });

      const yearTargets = yearLabelRefs.current.map((el) => {
        if (!el) return {focus: 0, edgeAlpha: 1};
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height * 0.5;
        const focus = smoothstep(1 - Math.abs(mid - centerY) / (falloff * 1.05));

        let edgeAlpha = 1;
        if (mid < topFadeEnd) {
          edgeAlpha = smoothstep((mid - topFadeStart) / Math.max(1, topFadeEnd - topFadeStart));
        }
        return {focus, edgeAlpha};
      });

      const lineRects = lineSegRefs.current.map((el) => {
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {top: rect.top, bottom: rect.bottom, height: Math.max(1, rect.height)};
      });

      let needsMore = false;
      const damp = reduced ? 1 : 0.22;

      // === BATCHED WRITES ===
      // Lock the blurred backdrop image to viewport y = 0 so its split edge aligns
      // seamlessly with the left 40% / top 40dvh Hero portrait, and scroll the
      // timeline track inside the stationary sticky folder mask.
      if (bgWrapRef.current) {
        bgWrapRef.current.style.transform = `translate3d(0, ${(-bgFrameTop).toFixed(2)}px, 0)`;
      }
      if (trackWrapRef.current) {
        const offsetY = spacerTop - bgFrameTop;
        trackWrapRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
      }

      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        if (reduced) {
          el.style.transform = 'none';
          el.style.opacity = '1';
          return;
        }
        const target = itemTargets[i].focus;
        const prev = initialized && itemCurrent[i] !== undefined ? itemCurrent[i] : target;
        const next = prev + (target - prev) * damp;
        if (Math.abs(target - next) > 0.002) needsMore = true;
        itemCurrent[i] = Math.abs(target - next) <= 0.002 ? target : next;

        const scale = 0.93 + itemCurrent[i] * 0.2;
        const shiftX = itemCurrent[i] * (isPortrait ? 4 : 8);
        const opacity = (0.58 + itemCurrent[i] * 0.42) * itemTargets[i].edgeAlpha;

        el.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
      });

      yearLabelRefs.current.forEach((el, i) => {
        if (!el) return;
        if (reduced) {
          el.style.transform = 'none';
          el.style.opacity = '1';
          return;
        }
        const target = yearTargets[i].focus;
        const prev = initialized && yearCurrent[i] !== undefined ? yearCurrent[i] : target;
        const next = prev + (target - prev) * damp;
        if (Math.abs(target - next) > 0.002) needsMore = true;
        yearCurrent[i] = Math.abs(target - next) <= 0.002 ? target : next;

        const scale = 0.9 + yearCurrent[i] * 0.38;
        const opacity = (0.76 + yearCurrent[i] * 0.24) * yearTargets[i].edgeAlpha;

        el.style.transform = `translateZ(0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
      });

      // Smooth top fade along the vertical white rail
      lineSegRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = lineRects[i];
        if (!r) return;
        if (r.bottom <= topFadeStart) {
          el.style.opacity = '0';
        } else if (r.top >= topFadeEnd) {
          el.style.opacity = '1';
          el.style.background = '#ffffff';
        } else {
          const pStart = (((topFadeStart - r.top) / r.height) * 100).toFixed(1);
          const pEnd = (((topFadeEnd - r.top) / r.height) * 100).toFixed(1);
          el.style.opacity = '1';
          el.style.background = `linear-gradient(to bottom, rgba(255, 255, 255, 0) ${pStart}%, rgba(255, 255, 255, 1) ${pEnd}%)`;
        }
      });

      initialized = true;
      if (needsMore) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const syncStickyPositionNow = () => {
      const bgFrameTop = bgFrameRef.current
        ? bgFrameRef.current.getBoundingClientRect().top
        : 0;
      const spacerTop = spacerRef.current
        ? spacerRef.current.getBoundingClientRect().top
        : bgFrameTop;
      if (bgWrapRef.current) {
        bgWrapRef.current.style.transform = `translate3d(0, ${(-bgFrameTop).toFixed(2)}px, 0)`;
      }
      if (trackWrapRef.current) {
        const offsetY = spacerTop - bgFrameTop;
        trackWrapRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
      }
    };

    const schedule = () => {
      syncStickyPositionNow();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener('scroll', schedule, {passive: true});
    document.addEventListener('scroll', schedule, {capture: true, passive: true});
    window.addEventListener('resize', schedule, {passive: true});
    window.visualViewport?.addEventListener('resize', schedule, {passive: true});
    portraitQuery.addEventListener('change', schedule);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      document.removeEventListener('scroll', schedule, {capture: true});
      window.removeEventListener('resize', schedule);
      window.visualViewport?.removeEventListener('resize', schedule);
      portraitQuery.removeEventListener('change', schedule);
    };
  }, []);

  let itemIdxCounter = 0;
  let lineIdxCounter = 0;

  return (
    <div className="cyra-exp-section">
      {/* Sticky blurred other-half portrait backdrop masked to card_2_shape.png */}
      <div className="cyra-exp-sticky-bg" aria-hidden="true">
        <div className="cyra-exp-flip">
          <div
            ref={bgFrameRef}
            className="cyra-exp-bg-frame"
            style={{
              WebkitMaskImage: `url("${CARD_SHAPE_MASKS.card2}"), linear-gradient(#000, #000)`,
              maskImage: `url("${CARD_SHAPE_MASKS.card2}"), linear-gradient(#000, #000)`,
            }}
          >
            <div className="cyra-exp-bg-align">
              <div className="cyra-exp-bg-unflip">
                <div ref={bgWrapRef} className="cyra-next-bg-wrap">
                  <ResilientImage
                    src={NEXT_CARD_MEDIA.src}
                    fallbackSrc={NEXT_CARD_MEDIA.fallbackSrc}
                    alt=""
                    loading="lazy"
                    className="cyra-next-bg select-none"
                    fallbackClassName="bg-gradient-to-br from-[#050608] via-[#101216] to-[#050608]"
                  />
                </div>
              </div>
            </div>
            <div className="cyra-exp-bg-scrim" />
          </div>
        </div>
        <CardStickers items={CARD3_STICKERS} />
      </div>

      {/* Top-layer sticky folder outline unclipped & strictly above timeline rail & In Profile */}
      <div className="cyra-exp-sticky-outline" aria-hidden="true">
        <div className="cyra-folder-outline-stage cyra-exp-outline-stage">
          <img
            src={CARD_SHAPE_OUTLINES.card2}
            alt=""
            className="cyra-folder-outline-img"
            draggable={false}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Sticky timeline content masked strictly inside the exact same card_2_shape.png contour */}
      <div className="cyra-exp-sticky-content">
        <div className="cyra-exp-flip">
          <div
            ref={contentFrameRef}
            className="cyra-exp-content-frame"
            style={{
              WebkitMaskImage: `url("${CARD_SHAPE_MASKS.card2}"), linear-gradient(#000, #000)`,
              maskImage: `url("${CARD_SHAPE_MASKS.card2}"), linear-gradient(#000, #000)`,
            }}
          >
            <div className="cyra-exp-bg-align">
              <div className="cyra-exp-bg-unflip">
                <div ref={trackWrapRef} className="cyra-exp-track-wrap">
                  <div ref={trackRef} className="cyra-exp-track">
          {/* Opening top cap line */}
          <div className="cyra-tl-cap-row" aria-hidden="true">
            <div className="cyra-tl-rail">
              <span
                ref={(node) => {
                  lineSegRefs.current[lineIdxCounter++] = node;
                }}
                className="cyra-tl-line cyra-tl-line-cap"
              />
            </div>
            <div />
          </div>

          {EXPERIENCE_TIMELINE.map((group, groupIdx) => {
            const hasEntries = group.entries.length > 0;
            const isLastGroup = groupIdx === EXPERIENCE_TIMELINE.length - 1;

            return (
              <div
                key={group.year}
                id={group.id}
                ref={(node) => {
                  yearAnchorRefs.current[group.year] = node;
                }}
                className="cyra-tl-group-rows"
              >
                {hasEntries ? (
                  group.entries.map((entry, entryIdx) => {
                    const iIdx = itemIdxCounter++;
                    const isYearRow = entryIdx === group.alignIndex;

                    return (
                      <div key={`${group.year}-${entry.title}`} className="cyra-tl-row">
                        <div className="cyra-tl-rail" aria-hidden="true">
                          {isYearRow ? (
                            <>
                              <span
                                ref={(node) => {
                                  lineSegRefs.current[lineIdxCounter++] = node;
                                }}
                                className="cyra-tl-line"
                              />
                              <span
                                ref={(node) => {
                                  yearLabelRefs.current[groupIdx] = node;
                                  yearLabelAnchorRefs.current[group.year] = node;
                                }}
                                className="cyra-tl-year font-display font-bold tabular-nums"
                              >
                                {group.year}
                              </span>
                              <span
                                ref={(node) => {
                                  lineSegRefs.current[lineIdxCounter++] = node;
                                }}
                                className="cyra-tl-line"
                              />
                            </>
                          ) : (
                            <span
                              ref={(node) => {
                                lineSegRefs.current[lineIdxCounter++] = node;
                              }}
                              className="cyra-tl-line"
                            />
                          )}
                        </div>

                        <div className="cyra-tl-entry-cell">
                          <div
                            ref={(node) => {
                              itemRefs.current[iIdx] = node;
                            }}
                            className="cyra-tl-entry"
                          >
                            <h3 className="cyra-tl-title font-display font-bold">
                              {entry.title}
                            </h3>
                            <p className="cyra-tl-role font-sans italic">
                              {entry.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="cyra-tl-row cyra-tl-row-milestone">
                    <div className="cyra-tl-rail" aria-hidden="true">
                      <span
                        ref={(node) => {
                          lineSegRefs.current[lineIdxCounter++] = node;
                        }}
                        className="cyra-tl-line"
                      />
                      <span
                        ref={(node) => {
                          yearLabelRefs.current[groupIdx] = node;
                          yearLabelAnchorRefs.current[group.year] = node;
                        }}
                        className="cyra-tl-year font-display font-bold tabular-nums"
                      >
                        {group.year}
                      </span>
                      <span
                        ref={(node) => {
                          lineSegRefs.current[lineIdxCounter++] = node;
                        }}
                        className={`cyra-tl-line ${isLastGroup ? 'cyra-tl-line-tail' : ''}`}
                      />
                    </div>
                    <div className="cyra-tl-entry-cell" aria-hidden="true" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Closing bottom tail line */}
          <div className="cyra-tl-tail-row" aria-hidden="true">
            <div className="cyra-tl-rail">
              <span
                ref={(node) => {
                  lineSegRefs.current[lineIdxCounter++] = node;
                }}
                className="cyra-tl-line cyra-tl-line-tail"
              />
              </div>
              <div />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Normal-flow spacer giving Card 3 its exact scroll travel height */}
      <div ref={spacerRef} className="cyra-exp-scroll-spacer" aria-hidden="true" />
    </div>
  );
}
