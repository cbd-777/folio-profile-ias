import {RefObject, useEffect, useRef} from 'react';

const HERO_BACK_SRC =
  'https://res.cloudinary.com/vlxvyibq/image/upload/v1798394284/Dreamy_Midnight_Star_Portrait.png';

const STAMP_LIFE_MS = 1100;
const AUTO_WANDER_IDLE_MS = 2500;

interface StampLobe {
  dx: number;
  dy: number;
  r: number;
}

interface Stamp {
  x: number;
  y: number;
  t: number;
  lobes: StampLobe[];
}

function detectMobile(): boolean {
  if (typeof window === 'undefined') return false;
  const mm = window.matchMedia;
  const noHoverOrCoarse = mm ? mm('(hover: none), (pointer: coarse)').matches : false;
  const mobileUA =
    /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent || '',
    );
  const narrowScreen = window.innerWidth <= 1024;
  return noHoverOrCoarse || mobileUA || narrowScreen;
}

interface HeroBrushOverlayProps {
  panelRef: RefObject<HTMLElement | null>;
}

export function HeroBrushOverlay({panelRef}: HeroBrushOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    if (!panel || !canvas || !cursor) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mask = document.createElement('canvas');
    const mctx = mask.getContext('2d');
    const buf = document.createElement('canvas');
    const bctx = buf.getContext('2d');
    if (!mctx || !bctx) return;

    const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const portraitMQ = window.matchMedia('(orientation: portrait)');
    let reducedMotion = motionMQ.matches;
    let shouldAutoPlay = detectMobile();
    let isVisible = true;

    let isBackLoaded = false;
    let needsRender = false;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const stamps: Stamp[] = [];
    let last: {x: number; y: number} | null = null;
    let lastMove = -AUTO_WANDER_IDLE_MS;
    let autoT = 0;
    let prevNow = performance.now();

    const back = new Image();
    back.referrerPolicy = 'no-referrer';
    back.onload = () => {
      isBackLoaded = true;
      if (stamps.length > 0) {
        needsRender = true;
        scheduleFrame();
      }
    };
    back.src = HERO_BACK_SRC;
    if (back.complete && back.naturalWidth > 0) {
      isBackLoaded = true;
    }

    function drawSplitBack(c: CanvasRenderingContext2D, cw: number, ch: number) {
      if (!back.naturalWidth || !back.naturalHeight || cw <= 0 || ch <= 0) return;
      const ir = back.naturalWidth / back.naturalHeight;
      const isWideMatch = ir >= 1.25;
      const isPortrait = portraitMQ.matches;

      // Match .cyra-hero-half-img full-viewport 40/60 slice geometry for wide portraits,
      // or cover directly inside the hero panel for square/vertical compositions.
      const targetW = isWideMatch ? (isPortrait ? cw : cw * 2.5) : cw;
      const targetH = isWideMatch ? (isPortrait ? ch * 2.5 : ch) : ch;
      const tr = targetW / targetH;

      let dw: number;
      let dh: number;
      if (ir > tr) {
        dh = targetH;
        dw = dh * ir;
      } else {
        dw = targetW;
        dh = dw / ir;
      }

      const dx = (targetW - dw) / 2;
      const dy = (targetH - dh) / 2;
      c.drawImage(back, dx, dy, dw, dh);
    }

    function hideCursor() {
      cursor!.style.opacity = '0';
      cursor!.classList.remove('is-hovering');
    }

    function syncAutoMode() {
      const nextAuto = detectMobile();
      if (nextAuto !== shouldAutoPlay) {
        shouldAutoPlay = nextAuto;
        if (shouldAutoPlay) {
          hideCursor();
        }
        scheduleFrame();
      }
    }

    function resize() {
      const rect = panel!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      const pw = Math.max(1, Math.round(width * dpr));
      const ph = Math.max(1, Math.round(height * dpr));
      canvas!.width = mask.width = buf.width = pw;
      canvas!.height = mask.height = buf.height = ph;
      needsRender = stamps.length > 0;
      syncAutoMode();
      scheduleFrame();
    }

    let rafId = 0;

    function isClientInsidePanel(clientX: number, clientY: number) {
      const rect = panel!.getBoundingClientRect();
      return (
        rect.width > 0 &&
        rect.height > 0 &&
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      );
    }

    function isCoveredByDeckOrFooter(clientX: number, clientY: number) {
      const deckEl = document.querySelector('.cyra-deck-col');
      const footerEl = document.getElementById('footer-section');
      if (footerEl) {
        const fRect = footerEl.getBoundingClientRect();
        if (clientY >= fRect.top && clientY <= fRect.bottom) return true;
      }
      if (portraitMQ.matches && deckEl) {
        const rect = panel!.getBoundingClientRect();
        if (clientY > rect.bottom) return true;
      } else if (!portraitMQ.matches) {
        const rect = panel!.getBoundingClientRect();
        if (clientX > rect.right) return true;
      }
      return false;
    }

    function addStamp(x: number, y: number, now: number) {
      const scaleRef = Math.max(Math.min(width, height), 240);
      const compact = shouldAutoPlay || window.innerWidth < 1280;
      const base = scaleRef * (compact ? 0.085 : 0.115);
      const lobes: StampLobe[] = [];
      const count = 3 + ((Math.random() * 3) | 0);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * base * 0.45;
        lobes.push({
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist,
          r: base * (0.45 + Math.random() * 0.55),
        });
      }
      stamps.push({x, y, t: now, lobes});
      needsRender = true;
      scheduleFrame();
    }

    function pointerTo(clientX: number, clientY: number, now: number) {
      const rect = panel!.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (last) {
        const dist = Math.hypot(x - last.x, y - last.y);
        const scaleRef = Math.max(Math.min(width, height), 240);
        const step = scaleRef * (shouldAutoPlay || window.innerWidth < 1280 ? 0.022 : 0.032);
        const n = Math.min(40, Math.floor(dist / step));
        for (let i = 1; i <= n; i++) {
          const ratio = i / n;
          addStamp(last.x + (x - last.x) * ratio, last.y + (y - last.y) * ratio, now);
        }
      }
      addStamp(x, y, now);
      last = {x, y};
      lastMove = now;
    }

    function moveCursor(clientX: number, clientY: number, overInteractive: boolean) {
      if (shouldAutoPlay || window.innerWidth < 1280 || overInteractive) {
        hideCursor();
        return;
      }
      cursor!.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      cursor!.style.opacity = '1';
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (
        !isVisible ||
        !isClientInsidePanel(e.clientX, e.clientY) ||
        isCoveredByDeckOrFooter(e.clientX, e.clientY)
      ) {
        last = null;
        hideCursor();
        return;
      }
      const target = e.target as HTMLElement | null;
      const overInteractive = Boolean(target && target.closest('a, button'));
      pointerTo(e.clientX, e.clientY, performance.now());
      moveCursor(e.clientX, e.clientY, overInteractive);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (
        !isVisible ||
        !isClientInsidePanel(e.clientX, e.clientY) ||
        isCoveredByDeckOrFooter(e.clientX, e.clientY)
      ) {
        last = null;
        hideCursor();
        return;
      }
      const target = e.target as HTMLElement | null;
      const overInteractive = Boolean(target && target.closest('a, button'));
      last = null;
      pointerTo(e.clientX, e.clientY, performance.now());
      moveCursor(e.clientX, e.clientY, overInteractive);
    };

    const onPointerLeave = () => {
      last = null;
      hideCursor();
    };

    const onPointerUpOrCancel = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      last = null;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0 || !isVisible) return;
      const t = e.touches[0];
      if (!isClientInsidePanel(t.clientX, t.clientY) || isCoveredByDeckOrFooter(t.clientX, t.clientY)) {
        return;
      }
      last = null;
      pointerTo(t.clientX, t.clientY, performance.now());
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0 || !isVisible) return;
      const t = e.touches[0];
      if (!isClientInsidePanel(t.clientX, t.clientY) || isCoveredByDeckOrFooter(t.clientX, t.clientY)) {
        last = null;
        return;
      }
      pointerTo(t.clientX, t.clientY, performance.now());
    };

    const onTouchEnd = () => {
      last = null;
    };

    const onScrollCheck = () => {
      if (!isVisible) hideCursor();
    };

    window.addEventListener('pointermove', onPointerMove, {passive: true});
    window.addEventListener('pointerdown', onPointerDown, {passive: true});
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerup', onPointerUpOrCancel);
    window.addEventListener('pointercancel', onPointerUpOrCancel);
    window.addEventListener('scroll', onScrollCheck, {passive: true});

    window.addEventListener('touchstart', onTouchStart, {passive: true});
    window.addEventListener('touchmove', onTouchMove, {passive: true});
    window.addEventListener('touchend', onTouchEnd, {passive: true});
    window.addEventListener('touchcancel', onTouchEnd, {passive: true});

    const onMotionMQChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    motionMQ.addEventListener?.('change', onMotionMQChange);

    function autoWander(now: number, dt: number) {
      if (now - lastMove < AUTO_WANDER_IDLE_MS) return;
      if (width <= 0 || height <= 0) return;
      autoT += dt;
      const x = width * (0.5 + Math.sin(autoT * 1.25) * 0.28);
      const y = height * (0.52 + Math.sin(autoT * 0.9 + 1) * 0.24);
      if (last && Math.hypot(x - last.x, y - last.y) > width * 0.015) {
        addStamp(x, y, now);
        last = {x, y};
      } else if (!last) {
        addStamp(x, y, now);
        last = {x, y};
      }
    }

    function renderFrame(now: number) {
      rafId = 0;
      const dt = Math.min((now - prevNow) / 1000, 0.05);
      prevNow = now;

      if (shouldAutoPlay && isVisible && !reducedMotion) {
        autoWander(now, dt);
      }

      const hadStamps = stamps.length > 0;
      while (stamps.length > 0 && now - stamps[0].t > STAMP_LIFE_MS) {
        stamps.shift();
      }
      if (hadStamps) needsRender = true;

      if (needsRender) {
        ctx!.setTransform(1, 0, 0, 1, 0, 0);
        ctx!.globalCompositeOperation = 'source-over';
        ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

        if (stamps.length > 0 && isBackLoaded) {
          mctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
          mctx!.clearRect(0, 0, width, height);
          mctx!.fillStyle = '#000';

          for (const s of stamps) {
            const k = 1 - (now - s.t) / STAMP_LIFE_MS;
            const scale = k < 0.75 ? k / 0.75 : 1;
            if (scale <= 0) continue;
            for (const l of s.lobes) {
              mctx!.beginPath();
              mctx!.arc(
                s.x + l.dx * scale,
                s.y + l.dy * scale,
                l.r * Math.pow(scale, 0.8),
                0,
                Math.PI * 2,
              );
              mctx!.fill();
            }
          }

          bctx!.setTransform(1, 0, 0, 1, 0, 0);
          bctx!.globalCompositeOperation = 'source-over';
          bctx!.clearRect(0, 0, buf.width, buf.height);
          bctx!.drawImage(mask, 0, 0);
          bctx!.globalCompositeOperation = 'source-in';
          drawSplitBack(bctx!, buf.width, buf.height);
          ctx!.globalCompositeOperation = 'source-over';
          ctx!.drawImage(buf, 0, 0);
        }

        needsRender = stamps.length > 0;
      }

      if ((isVisible && shouldAutoPlay && !reducedMotion) || stamps.length > 0 || needsRender) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function scheduleFrame() {
      if (!rafId) {
        prevNow = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    resize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(panel);
    }
    window.addEventListener('resize', resize);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const nextVis = Boolean(entry && entry.isIntersecting);
          if (nextVis !== isVisible) {
            isVisible = nextVis;
            if (!isVisible) {
              last = null;
              hideCursor();
            } else {
              scheduleFrame();
            }
          }
        },
        {threshold: 0.01},
      );
      io.observe(panel);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerup', onPointerUpOrCancel);
      window.removeEventListener('pointercancel', onPointerUpOrCancel);
      window.removeEventListener('scroll', onScrollCheck);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      motionMQ.removeEventListener?.('change', onMotionMQChange);
    };
  }, [panelRef]);

  return (
    <>
      <div className="cyra-hero-brush-stage" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      <div ref={cursorRef} className="cyra-hero-brush-cursor" aria-hidden="true" />
    </>
  );
}
