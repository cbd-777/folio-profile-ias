import * as React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

interface ProfileAsset {
    src: string
    alt: string
}

interface DisciplineItem {
    index: string
    title: string
    description: string
}

interface ContactSocialLink {
    label: string
    href: string
}

interface TimelineEntry {
    title: string
    role: string
}

interface TimelineYearGroup {
    year: string
    id: string
    alignIndex: number
    entries: TimelineEntry[]
}

interface AchievementItem {
    index: string
    title: string
    detail?: string
}

interface StickerPlacement {
    id: string
    src: string
    alt: string
    className: string
}

const HERO_MEDIA: ProfileAsset = {
    src: "https://static.wixstatic.com/media/08c165_1c5d942bbbee458d91f094d79ca00737~mv2.png",
    alt: "Close-up high-contrast monochrome portrait of Cyra with closed eyes framed by hands",
}

const NEXT_CARD_MEDIA: ProfileAsset = {
    src: "https://static.wixstatic.com/media/08c165_174e64d8ceba4e29a30096cd6a762b55~mv2.png",
    alt: "Soft blurred high-contrast monochrome editorial portrait backdrop matching hero",
}

const HERO_BACK_SRC =
    "https://res.cloudinary.com/vlxvyibq/image/upload/v1798394284/Dreamy_Midnight_Star_Portrait.png"

const CARD_SHAPE_MASKS = {
    card1: "https://res.cloudinary.com/vlxvyibq/image/upload/v1798407505/card_1_shape.png",
    card2: "https://res.cloudinary.com/vlxvyibq/image/upload/v1798407505/card_2_shape.png",
} as const

const CARD_SHAPE_OUTLINES = {
    card1: "https://res.cloudinary.com/vlxvyibq/image/upload/v1798426099/card_1_outline.png",
    card2: "https://res.cloudinary.com/vlxvyibq/image/upload/v1798426101/card_2_outline.png",
} as const

const STICKER_URLS = {
    lightStar:
        "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417431/light_star.png",
    purpleHeart:
        "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417418/purple_heart.png",
    yellowStar:
        "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417413/yellow_star.png",
    apple: "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417433/apple.png",
    pinkFlower:
        "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417436/pink_flower.png",
    boom: "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417414/boom.png",
    pencil: "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417433/pencil.png",
    dog: "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417414/dog.png",
    blueButton:
        "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417413/blue_button.png",
    cloud: "https://res.cloudinary.com/vlxvyibq/image/upload/v1798417431/cloud.png",
} as const

const HERO_ABOUT = {
    heading: "Hi, I'm Cyra. And I just can't pick one.",
    paragraph1: "Especially when it comes to mediums.",
    paragraph2Before:
        "Fortunately, I want to leave it that way. My work moves between design, photography, and film, exploring different ways of ",
    paragraph2Highlight: "translating stories into experiences",
    paragraph2After:
        ". At the heart of my practice is a desire to build worlds people can care about, while keeping an eye on what's next and where the creative scene is headed to.",
}

const DISCIPLINES: DisciplineItem[] = [
    {
        index: "01",
        title: "DESIGN",
        description:
            "creative direction, editorial photography, graphic design, illustration, layout design, typography",
    },
    {
        index: "02",
        title: "PRODUCTION",
        description:
            "screenwriting, storyboarding, video editing, color grading, and acting",
    },
    {
        index: "03",
        title: "MANAGEMENT",
        description:
            "marketing strategy, campaign development, project coordination, events facilitation",
    },
]

const CONTACT_INFO = {
    heading: "Digital Whereabouts",
    email: "cyra.dematawaran@gmail.com",
    emailHref: "mailto:cyra.dematawaran@gmail.com",
    socials: [
        { label: "Facebook", href: "https://www.facebook.com/cyra.dematawaran" },
        { label: "Instagram", href: "https://www.instagram.com/cybd_/" },
        { label: "TikTok", href: "https://www.tiktok.com/@cyrabd?lang=fr" },
        { label: "YouTube", href: "https://www.youtube.com/@cyrabd" },
        {
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/cyra-dematawaran-009579344/",
        },
    ] satisfies ContactSocialLink[],
}

const EXPERIENCE_TIMELINE: TimelineYearGroup[] = [
    {
        year: "2026",
        id: "timeline-2026",
        alignIndex: 1,
        entries: [
            { title: "SBAPN by XYVRL", role: "Creative Director" },
            { title: "Throw A Fit!", role: "Producer, Creative Director" },
            { title: "emole (エモル) BUMP PH", role: "Marketing Intern" },
        ],
    },
    {
        year: "2025",
        id: "timeline-2025",
        alignIndex: 0,
        entries: [{ title: "BenildeFilm Media Committee", role: "Creative Head" }],
    },
    {
        year: "2024",
        id: "timeline-2024",
        alignIndex: 0,
        entries: [
            { title: "De La Salle-College of Saint Benilde", role: "ABFILM" },
        ],
    },
    {
        year: "2023",
        id: "timeline-2023",
        alignIndex: 3,
        entries: [
            { title: "Bring On The Roar", role: "Creative Director" },
            { title: "UST Tiger TV", role: "Graphics Staff" },
            { title: "UST-SHS Student Council", role: "Creatives Co-Director" },
            { title: "UST Sinagtala", role: "Marketing Head" },
        ],
    },
    {
        year: "2022",
        id: "timeline-2022",
        alignIndex: 0,
        entries: [
            {
                title: "University of Santo Tomas-Senior High School",
                role: "Music, Arts, and Design",
            },
        ],
    },
]

const ACHIEVEMENTS: AchievementItem[] = [
    {
        index: "01",
        title: "Top 10 Finalist, 9th Sine Kabataan",
    },
    {
        index: "02",
        title: "Best Actress, CineMapua 2026",
    },
    {
        index: "03",
        title: "Official Participant, Sumedang Short Film Festival 2025",
        detail: "for Permanent Markers, short film directed and edited by Cyra",
    },
    {
        index: "04",
        title: "Official Selection, Lift-Off Global Network 2025",
        detail: "for 50/50, short film directed and edited by Cyra",
    },
    {
        index: "05",
        title: "Awarded 3rd Place for Ditto Sarmiento Journalism Cup",
        detail: "a nationwide infographic competition",
    },
]

const CARD1_STICKERS: StickerPlacement[] = [
    {
        id: "pink-flower",
        src: STICKER_URLS.pinkFlower,
        alt: "Pink flower sticker",
        className: "cyra-stk-flower",
    },
    {
        id: "light-star",
        src: STICKER_URLS.lightStar,
        alt: "Light star sticker",
        className: "cyra-stk-light-star",
    },
    {
        id: "cloud",
        src: STICKER_URLS.cloud,
        alt: "Cloud sticker",
        className: "cyra-stk-cloud",
    },
]

const CARD2_STICKERS: StickerPlacement[] = [
    {
        id: "yellow-star",
        src: STICKER_URLS.yellowStar,
        alt: "Yellow star sticker",
        className: "cyra-stk-yellow-star",
    },
    {
        id: "purple-heart",
        src: STICKER_URLS.purpleHeart,
        alt: "Purple heart sticker",
        className: "cyra-stk-heart",
    },
    {
        id: "blue-button",
        src: STICKER_URLS.blueButton,
        alt: "Blue button sticker",
        className: "cyra-stk-button",
    },
]

const CARD3_STICKERS: StickerPlacement[] = [
    {
        id: "boom",
        src: STICKER_URLS.boom,
        alt: "Boom sticker",
        className: "cyra-stk-boom",
    },
    {
        id: "pencil",
        src: STICKER_URLS.pencil,
        alt: "Pencil sticker",
        className: "cyra-stk-pencil",
    },
]

const CARD4_STICKERS: StickerPlacement[] = [
    {
        id: "apple",
        src: STICKER_URLS.apple,
        alt: "Apple sticker",
        className: "cyra-stk-apple",
    },
    {
        id: "dog",
        src: STICKER_URLS.dog,
        alt: "Dog sticker",
        className: "cyra-stk-dog",
    },
]

type ActiveSection =
    | "about"
    | "contact"
    | "y2026"
    | "y2025"
    | "y2024"
    | "y2023"
    | "y2022"
    | "awards"

type NavHoverKind = "about" | "contact" | "year" | "achievements"

const TIMELINE_YEARS = ["2026", "2025", "2024", "2023", "2022"] as const
type TimelineYear = (typeof TIMELINE_YEARS)[number]

const STAMP_LIFE_MS = 1100
const AUTO_WANDER_IDLE_MS = 2500

interface StampLobe {
    dx: number
    dy: number
    r: number
}

interface Stamp {
    x: number
    y: number
    t: number
    lobes: StampLobe[]
}

function clamp01(t: number): number {
    return Math.max(0, Math.min(1, t))
}

function smoothstep(t: number): number {
    const x = clamp01(t)
    return x * x * (3 - 2 * x)
}

function easeOutCubic(t: number): number {
    const inv = 1 - clamp01(t)
    return 1 - inv * inv * inv
}

function detectMobile(): boolean {
    if (typeof window === "undefined") return false
    const mm = window.matchMedia
    const noHoverOrCoarse = mm
        ? mm("(hover: none), (pointer: coarse)").matches
        : false
    const mobileUA =
        /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent || ""
        )
    const narrowScreen = window.innerWidth <= 1024
    return noHoverOrCoarse || mobileUA || narrowScreen
}

const CYRA_CSS = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=Geist+Mono:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");

.cyra-root {
  --font-display: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  position: relative;
  min-height: 100dvh;
  width: 100%;
  background-color: #ffffff;
  color: #111827;
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  box-sizing: border-box;
}

.cyra-root *,
.cyra-root *::before,
.cyra-root *::after {
  box-sizing: border-box;
}

.cyra-font-display { font-family: var(--font-display); }
.cyra-font-sans { font-family: var(--font-sans); }
.cyra-font-mono { font-family: var(--font-mono); }
.cyra-tabular-nums { font-variant-numeric: tabular-nums; }

@media (prefers-reduced-motion: reduce) {
  .cyra-root *,
  .cyra-root *::before,
  .cyra-root *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

.cyra-highlight-marker {
  background: linear-gradient(
    to bottom,
    transparent 8%,
    rgba(241, 198, 238, 0.92) 8%,
    rgba(241, 198, 238, 0.92) 94%,
    transparent 94%
  );
  padding-inline: 0.16em;
  margin-inline: -0.05em;
  border-radius: 1px;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

.cyra-main {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  --cyra-tab-overlap: calc(7.98vw + 3.1dvh);
}

.cyra-anchor-zero {
  height: 0;
  width: 0;
}

.cyra-hero-panel {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  width: 100%;
  height: 40dvh;
  flex-shrink: 0;
  overflow: hidden;
  background-color: #050608;
}

.cyra-hero-half-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  max-width: none;
  height: 100dvh;
  object-fit: cover;
  object-position: center;
  filter: grayscale(100%) brightness(0.52) contrast(1.7);
  user-select: none;
  -webkit-user-select: none;
}

.cyra-hero-scrim {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.32) 0%,
    rgba(0, 0, 0, 0.14) 50%,
    rgba(0, 0, 0, 0.42) 100%
  );
}

.cyra-hero-brush-stage {
  position: absolute;
  inset: 0;
  z-index: 5;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
}

.cyra-hero-brush-stage canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.cyra-hero-brush-cursor {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 18;
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border-radius: 50%;
  background: #f983b1;
  mix-blend-mode: difference;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease;
  will-change: transform;
}

@media (max-width: 1279px), (hover: none), (pointer: coarse) {
  .cyra-hero-brush-cursor {
    display: none;
  }
}

.cyra-hero-overlay-shell,
.cyra-heading-shell,
.cyra-nav-shell {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 20;
  width: 100%;
  height: 40dvh;
  pointer-events: none;
}

.cyra-hero-inner-pad {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  row-gap: clamp(1.1rem, 2.5dvh, 1.85rem);
  width: 100%;
  height: 100%;
  padding:
    max(clamp(4.45rem, 9.6dvh, 6rem), calc(env(safe-area-inset-top) + 4.5rem))
    max(2.25rem, env(safe-area-inset-right))
    calc(7.98vw + 3.1dvh + clamp(1.35rem, 2.6dvh, 2.15rem))
    max(2.25rem, env(safe-area-inset-left));
}

.cyra-overlay-heading {
  margin: 0;
  color: #f983b1;
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 0.88;
  white-space: nowrap;
  user-select: none;
  -webkit-user-select: none;
  font-size: clamp(2.35rem, min(14vw, 8.8dvh), 7.25rem);
}

.cyra-overlay-nav {
  pointer-events: auto;
}

/* Portrait-only 2-line Geist Mono editorial index anchored above folder cards */
.cyra-index-nav {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, max-content));
  column-gap: clamp(2.35em, 4.6vw, 3.2em);
  row-gap: max(2.15em, 1.25rem);
  align-items: baseline;
  font-family: var(--font-mono);
  font-size: clamp(9.5px, 2.55vw, 12px);
  line-height: 1.15;
  color: #f983b1;
}

@media (max-width: 359px) and (orientation: portrait) {
  .cyra-index-nav {
    font-size: 8.75px;
  }
}

@media (orientation: portrait) and (max-height: 700px) {
  .cyra-hero-inner-pad {
    row-gap: 0.95rem;
    padding-top: max(4.2rem, calc(env(safe-area-inset-top) + 4.2rem));
    padding-bottom: calc(7.98vw + 3.1dvh + clamp(1.15rem, 2.2dvh, 1.65rem));
  }

  .cyra-overlay-heading {
    font-size: clamp(1.85rem, min(11.5vw, 7.2dvh), 4.25rem);
  }

  .cyra-index-nav {
    font-size: clamp(8.5px, 2.35vw, 10.5px);
    row-gap: max(2.05em, 1.05rem);
  }
}

.cyra-nav-btn {
  position: relative;
  justify-self: start;
  white-space: nowrap;
  text-align: left;
  color: #f983b1;
  opacity: 0.85;
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
  font-weight: 400;
  padding: 0.3rem 0.4rem;
  margin: -0.3rem -0.4rem;
  border: 0;
  border-radius: 2px;
  background: transparent;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: opacity 150ms ease, color 150ms ease;
}

.cyra-nav-btn:hover,
.cyra-nav-btn:focus-visible {
  color: #f983b1;
  opacity: 1;
}

.cyra-nav-btn:focus-visible {
  outline: 2px solid #f983b1;
  outline-offset: 2px;
}

.cyra-nav-btn[aria-current="true"],
.cyra-nav-btn.is-active,
.cyra-nav-btn[aria-current="true"]:hover,
.cyra-nav-btn.is-active:hover,
.cyra-nav-btn[aria-current="true"]:focus-visible,
.cyra-nav-btn.is-active:focus-visible {
  color: #f1c6ee;
  opacity: 1;
  font-weight: 700;
  text-transform: uppercase;
}

.cyra-nav-btn-inner {
  position: relative;
  display: inline-block;
  isolation: isolate;
}

.cyra-nav-btn-text {
  position: relative;
  z-index: 1;
  color: inherit;
}

.cyra-nav-btn-inner::before {
  content: "";
  position: absolute;
  inset: -0.82em -0.92em;
  z-index: 0;
  pointer-events: none;
  background-color: #f983b1;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-mode: alpha;
  mask-mode: alpha;
  opacity: 0;
  transform: scale(0.94, 0.92);
  transition:
    opacity 150ms ease,
    background-color 150ms ease,
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.cyra-nav-btn--about .cyra-nav-btn-inner::before {
  -webkit-mask-image: url("https://res.cloudinary.com/vlxvyibq/image/upload/v1798421757/home_about_hover.png");
  mask-image: url("https://res.cloudinary.com/vlxvyibq/image/upload/v1798421757/home_about_hover.png");
  -webkit-mask-size: 522.45% 695.65%;
  mask-size: 522.45% 695.65%;
  -webkit-mask-position: 49.08% 48.61%;
  mask-position: 49.08% 48.61%;
}

.cyra-nav-btn--contact .cyra-nav-btn-inner::before {
  -webkit-mask-image: url("https://res.cloudinary.com/vlxvyibq/image/upload/v1798421759/home_contact_hover.png");
  mask-image: url("https://res.cloudinary.com/vlxvyibq/image/upload/v1798421759/home_contact_hover.png");
  -webkit-mask-size: 457.14% 765.55%;
  mask-size: 457.14% 765.55%;
  -webkit-mask-position: 50.55% 48.38%;
  mask-position: 50.55% 48.38%;
}

.cyra-nav-btn--year .cyra-nav-btn-inner::before {
  inset: -0.74em -0.92em;
  -webkit-mask-image: url("https://res.cloudinary.com/vlxvyibq/image/upload/v1798421757/home_year_hover.png");
  mask-image: url("https://res.cloudinary.com/vlxvyibq/image/upload/v1798421757/home_year_hover.png");
  -webkit-mask-size: 654.73% 758.29%;
  mask-size: 654.73% 758.29%;
  -webkit-mask-position: 49.93% 47.80%;
  mask-position: 49.93% 47.80%;
}

.cyra-nav-btn--achievements .cyra-nav-btn-inner::before {
  inset: -0.82em -1.08em;
  -webkit-mask-image: url("https://res.cloudinary.com/vlxvyibq/image/upload/v1798421759/home_achievements_hover.png");
  mask-image: url("https://res.cloudinary.com/vlxvyibq/image/upload/v1798421759/home_achievements_hover.png");
  -webkit-mask-size: 298.02% 714.29%;
  mask-size: 298.02% 714.29%;
  -webkit-mask-position: 52.09% 48.11%;
  mask-position: 52.09% 48.11%;
}

.cyra-nav-btn:hover .cyra-nav-btn-inner::before,
.cyra-nav-btn:focus-visible .cyra-nav-btn-inner::before {
  opacity: 1;
  background-color: #f983b1;
  transform: scale(1.06, 1.04);
}

.cyra-nav-btn[aria-current="true"] .cyra-nav-btn-inner::before,
.cyra-nav-btn.is-active .cyra-nav-btn-inner::before,
.cyra-nav-btn[aria-current="true"]:hover .cyra-nav-btn-inner::before,
.cyra-nav-btn.is-active:hover .cyra-nav-btn-inner::before,
.cyra-nav-btn[aria-current="true"]:focus-visible .cyra-nav-btn-inner::before,
.cyra-nav-btn.is-active:focus-visible .cyra-nav-btn-inner::before {
  opacity: 1;
  background-color: #f1c6ee;
  transform: scale(1.06, 1.04);
}

.cyra-deck-col {
  position: relative;
  width: 100%;
  margin-top: 40dvh;
  display: flex;
  flex-direction: column;
}

.cyra-sticky-card {
  position: sticky;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.cyra-footer-scroll-spacer {
  width: 100%;
  height: 100dvh;
  flex-shrink: 0;
  pointer-events: none;
}

.cyra-z-card1 { z-index: 40; }
.cyra-z-card2 { z-index: 50; }
.cyra-z-card3 { z-index: 54; }
.cyra-z-card4 { z-index: 57; }

.cyra-folder-surface {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: visible;
  pointer-events: none;
  transform: scaleX(-1);
}

.cyra-folder-surface--card2 {
  filter:
    drop-shadow(0 -12px 26px rgba(3, 16, 28, 0.28))
    drop-shadow(0 -2px 6px rgba(3, 16, 28, 0.18));
}

.cyra-folder-mask-full {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -21.8364%;
  width: 144.2025%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.cyra-folder-cap {
  position: relative;
  width: 100%;
  aspect-ratio: 4900 / 4166;
  flex-shrink: 0;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 103.6966%;
  mask-size: 100% 103.6966%;
  -webkit-mask-position: 0% 100%;
  mask-position: 0% 100%;
  -webkit-mask-mode: alpha;
  mask-mode: alpha;
}

.cyra-folder-body {
  margin-left: 13.3265%;
  width: 70.6735%;
  flex: 1 1 auto;
  margin-top: -1px;
  min-height: 0;
}

.cyra-folder-outline-stage {
  position: absolute;
  inset: 0;
  z-index: 30;
  overflow: visible;
  pointer-events: none;
}

.cyra-card2-outline-stage,
.cyra-exp-outline-stage {
  transform: scaleX(-1);
}

.cyra-folder-outline-img {
  position: absolute;
  top: 0;
  left: -21.8364%;
  width: 144.2025%;
  max-width: none;
  height: auto;
  transform: translate(0.06%, -3.44%);
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}

.cyra-card1-size {
  height: calc(60dvh - 2.35rem);
  min-height: calc(60dvh - 2.35rem);
  background-color: #ffffff;
}

.cyra-card2-size {
  height: auto;
  min-height: calc(60dvh + var(--cyra-tab-overlap));
  background-color: transparent;
}

.cyra-card3-tl {
  min-height: calc(60dvh + var(--cyra-tab-overlap));
  background-color: transparent;
}

.cyra-card4-size {
  min-height: 60dvh;
  background-color: transparent;
  pointer-events: none;
}

.cyra-intro-pad {
  position: relative;
  width: 100%;
  flex: 1 1 auto;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 1.75rem 2.65rem;
}

.cyra-intro-shift {
  position: relative;
  z-index: 20;
  width: 100%;
  max-width: 34rem;
  margin-inline: auto;
  transform: none;
}

@media (min-width: 1024px) {
  .cyra-intro-shift { max-width: 36rem; }
}
@media (min-width: 1280px) {
  .cyra-intro-shift { max-width: 38rem; }
}
@media (min-width: 1536px) {
  .cyra-intro-shift { max-width: 42rem; }
}

.cyra-statement-heading {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 700;
  color: #102638;
  text-wrap: balance;
  font-size: clamp(1.32rem, 4.9vw, 2rem);
  line-height: 1.06;
  letter-spacing: -0.03em;
}

.cyra-statement-body {
  font-size: clamp(0.84rem, 3.05vw, 1.04rem);
  line-height: 1.42;
}

.cyra-about-lead {
  margin: 0.75rem 0 0;
  color: #102638;
  font-weight: 500;
  max-width: 42ch;
  font-size: clamp(0.92rem, 3.35vw, 1.14rem);
  line-height: 1.38;
}

.cyra-about-p2 {
  margin: 0.625rem 0 0;
  color: #1c3245;
  max-width: 44ch;
}

.cyra-about-mark {
  color: #102638;
  font-weight: 400;
}

@media (min-width: 640px) {
  .cyra-about-lead { margin-top: 1rem; }
  .cyra-about-p2 { margin-top: 0.875rem; }
}

@media (min-width: 640px) and (orientation: portrait) {
  .cyra-hero-inner-pad {
    padding:
      max(clamp(4.85rem, 9.8dvh, 6.75rem), calc(env(safe-area-inset-top) + 4.75rem))
      4rem
      calc(7.98vw + 3.1dvh + clamp(1.5rem, 2.6dvh, 2.25rem));
  }

  .cyra-index-nav {
    column-gap: clamp(2.4em, 5vw, 3.6rem);
    row-gap: max(2.15em, 1.3rem);
    font-size: clamp(12px, 1.7vw, 15px);
  }

  .cyra-intro-pad {
    padding: 2.75rem 4.25rem;
  }

  .cyra-statement-heading {
    font-size: clamp(1.85rem, 4.1vw, 2.65rem);
  }

  .cyra-statement-body {
    font-size: clamp(1.04rem, 2.1vw, 1.32rem);
    line-height: 1.44;
  }

  .cyra-about-lead {
    font-size: clamp(1.14rem, 2.3vw, 1.46rem);
    line-height: 1.38;
  }
}

@media (orientation: landscape) {
  .cyra-overlay-heading {
    font-size: clamp(2.25rem, min(7.25vw, 15dvh), 11.5rem);
    margin-top: 0.44em;
  }

  .cyra-main {
    flex-direction: row;
    align-items: stretch;
    --cyra-tab-overlap: 0px;
  }

  .cyra-hero-panel {
    width: 40%;
    height: 100dvh;
  }

  .cyra-hero-half-img {
    width: 250%;
    height: 100dvh;
    left: 0;
    top: 0;
  }

  .cyra-hero-inner-pad {
    padding:
      max(clamp(5.25rem, 15vh, 11rem), calc(env(safe-area-inset-top) + 4.75rem))
      clamp(1.25rem, 2.4vw, 3rem)
      clamp(1.5rem, 5.5vh, 3.5rem)
      max(clamp(1.5rem, 2.8vw, 3.75rem), env(safe-area-inset-left));
  }

  .cyra-index-nav {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: max(2.25em, clamp(1.65rem, 2.8vw, 3rem));
    row-gap: max(2.05em, 1.15rem);
    font-size: clamp(10.5px, 0.92vw, 13.5px);
    width: 100%;
    max-width: 33rem;
  }

  .cyra-deck-col {
    width: 60%;
    margin-top: 0;
    margin-left: 40%;
  }

  .cyra-z-card2 { z-index: 50; }
  .cyra-z-card3 { z-index: 54; }
  .cyra-z-card4 { z-index: 57; }

  .cyra-folder-surface,
  .cyra-card2-outline-stage {
    transform: none;
  }

  .cyra-card1-size {
    height: auto;
    min-height: calc(100dvh - clamp(2.85rem, 6.2vh, 4.75rem));
  }

  .cyra-card2-size {
    height: auto;
    min-height: 100dvh;
  }

  .cyra-card3-tl {
    min-height: 100dvh;
  }

  .cyra-card4-size {
    min-height: 100dvh;
  }

  .cyra-intro-pad {
    justify-content: center;
    padding: clamp(2.5rem, 7vh, 5rem) clamp(2.25rem, 5.5vw, 7rem);
  }

  .cyra-intro-shift {
    transform: translate3d(0, 4%, 0);
  }

  .cyra-statement-heading {
    font-size: clamp(1.85rem, 2.65vw, 2.75rem);
    line-height: 1.05;
  }

  .cyra-statement-body {
    font-size: clamp(0.96rem, 1.24vw, 1.22rem);
    line-height: 1.48;
  }

  .cyra-about-lead {
    font-size: clamp(1.06rem, 1.42vw, 1.38rem);
    line-height: 1.4;
  }
}

@media (orientation: landscape) and (max-height: 540px) {
  .cyra-hero-inner-pad {
    padding:
      max(4.5rem, calc(env(safe-area-inset-top) + 4.25rem))
      1rem
      1rem
      max(1.25rem, env(safe-area-inset-left));
  }

  .cyra-overlay-heading {
    margin-top: 0;
  }

  .cyra-index-nav {
    column-gap: max(2.25em, 1.5rem);
    row-gap: max(2em, 0.95rem);
    font-size: 9.5px;
  }

  .cyra-statement-heading {
    font-size: 1.22rem;
    line-height: 1.08;
  }

  .cyra-statement-body {
    font-size: 0.8rem;
    line-height: 1.36;
  }

  .cyra-about-lead {
    font-size: 0.88rem;
    line-height: 1.32;
  }

  .cyra-intro-shift {
    transform: none;
  }

  .cyra-intro-pad {
    justify-content: center;
    align-items: center;
    padding: 1rem 2rem;
  }
}

/* =====================================================================
   CARD 2: DISCIPLINES & CONTACT
   ===================================================================== */
.cyra-card2-inner {
  position: relative;
  z-index: 15;
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1 1 auto;
  gap: clamp(1.75rem, 5.5dvh, 4.75rem);
  width: 100%;
  max-width: 48rem;
  height: 100%;
  margin-inline: auto;
  padding:
    calc(7.98% + clamp(0.85rem, 2dvh, 1.5rem))
    max(clamp(2.15rem, 7.2vw, 3rem), env(safe-area-inset-right))
    clamp(1rem, 2.2dvh, 1.85rem)
    max(clamp(2.15rem, 7.2vw, 3rem), env(safe-area-inset-left));
  color: #f983b1;
}

.cyra-disc-section {
  width: 100%;
}

.cyra-disc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: clamp(0.95rem, 3.6vw, 2.25rem);
  align-items: start;
}

.cyra-disc-col {
  display: flex;
  flex-direction: column;
  gap: clamp(0.32rem, 0.95dvh, 0.55rem);
}

.cyra-disc-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.16rem;
}

.cyra-disc-index {
  font-size: clamp(0.5rem, 1.65vw, 0.62rem);
  line-height: 1;
  letter-spacing: 0.08em;
  color: rgba(241, 198, 238, 0.72);
}

.cyra-disc-title {
  margin: 0;
  font-size: clamp(0.58rem, 1.95vw, 0.78rem);
  line-height: 1.08;
  letter-spacing: 0.02em;
  color: #f983b1;
  white-space: nowrap;
}

.cyra-disc-desc {
  margin: 0;
  font-size: clamp(0.53rem, 1.75vw, 0.68rem);
  line-height: 1.42;
  color: rgba(243, 220, 233, 0.9);
}

.cyra-contact-section {
  display: flex;
  flex-direction: column;
  gap: clamp(0.65rem, 1.9dvh, 1.25rem);
  width: 100%;
}

.cyra-contact-top {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.cyra-contact-heading {
  margin: 0;
  font-size: clamp(1.22rem, 4.6vw, 1.9rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: #f983b1;
  text-wrap: balance;
}

.cyra-contact-links-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(0.75rem, 2.1dvh, 1.25rem);
}

.cyra-contact-email {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: clamp(0.74rem, 2.75vw, 0.98rem);
  line-height: 1.25;
  color: #f983b1;
  text-decoration: none;
  max-width: 100%;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease;
}

.cyra-contact-email span {
  overflow-wrap: anywhere;
}

.cyra-contact-email-label {
  color: #102638;
  font-weight: 500;
}

.cyra-contact-mail-icon {
  width: clamp(14px, 3.6vw, 18px);
  height: clamp(14px, 3.6vw, 18px);
  flex-shrink: 0;
  color: #f983b1;
}

.cyra-contact-arrow {
  width: clamp(13px, 3.4vw, 16px);
  height: clamp(13px, 3.4vw, 16px);
  flex-shrink: 0;
  color: #f983b1;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.cyra-contact-email:hover .cyra-contact-arrow,
.cyra-contact-email:focus-visible .cyra-contact-arrow {
  transform: translate(2px, -2px);
}

.cyra-contact-email:focus-visible {
  outline: 2px solid #f983b1;
  outline-offset: 4px;
  border-radius: 3px;
}

.cyra-contact-socials {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(10px, 2.8vw, 15px);
}

.cyra-c2-social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: clamp(31px, 7.6vw, 37px);
  height: clamp(31px, 7.6vw, 37px);
  border-radius: 50%;
  color: #f1c6ee;
  text-decoration: none;
  filter: drop-shadow(0 3px 10px rgba(4, 14, 24, 0.35));
  transition:
    transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1),
    color 180ms ease,
    filter 200ms ease;
}

.cyra-c2-social-link svg {
  display: block;
  width: 100%;
  height: 100%;
}

.cyra-c2-social-link:hover,
.cyra-c2-social-link:focus-visible {
  transform: scale(1.16) translateY(-1.5px);
  color: #f983b1;
  filter: drop-shadow(0 6px 14px rgba(4, 14, 24, 0.45));
  outline: none;
}

.cyra-c2-social-link:active {
  transform: scale(0.94);
}

.cyra-c2-social-link:focus-visible {
  box-shadow: 0 0 0 2px #f983b1;
}

@media (min-width: 640px) and (orientation: portrait) {
  .cyra-card2-inner {
    gap: clamp(2.75rem, 7.5dvh, 5.75rem);
    padding: calc(7.98% + 1.5rem) 4.25rem 2.25rem;
  }

  .cyra-disc-grid {
    column-gap: clamp(1.85rem, 4.8vw, 3.25rem);
  }

  .cyra-disc-col { gap: 0.52rem; }
  .cyra-disc-index { font-size: 0.66rem; }
  .cyra-disc-title { font-size: clamp(0.82rem, 1.7vw, 1.02rem); }
  .cyra-disc-desc {
    font-size: clamp(0.7rem, 1.35vw, 0.82rem);
    line-height: 1.45;
  }
  .cyra-contact-heading { font-size: clamp(1.85rem, 4vw, 2.65rem); }
  .cyra-contact-email { font-size: clamp(0.96rem, 1.9vw, 1.2rem); }
  .cyra-c2-social-link {
    width: clamp(34px, 4.5vw, 40px);
    height: clamp(34px, 4.5vw, 40px);
  }
}

@media (orientation: landscape) {
  .cyra-card2-inner {
    justify-content: center;
    gap: clamp(8.5rem, 24vh, 17rem);
    max-width: min(56rem, 100%);
    padding:
      calc(7.98% + clamp(1.25rem, 3vh, 2.75rem))
      clamp(2.25rem, 5vw, 6.25rem)
      clamp(2rem, 5vh, 4.25rem);
  }

  .cyra-disc-grid { column-gap: clamp(1.85rem, 3.8vw, 4.25rem); }
  .cyra-disc-col { gap: 0.6rem; }
  .cyra-disc-head {
    flex-direction: row;
    align-items: baseline;
    gap: 0.45rem;
  }
  .cyra-disc-index { font-size: clamp(0.58rem, 0.7vw, 0.7rem); }
  .cyra-disc-title { font-size: clamp(0.76rem, 1.02vw, 1rem); }
  .cyra-disc-desc {
    font-size: clamp(0.66rem, 0.78vw, 0.82rem);
    line-height: 1.5;
  }
  .cyra-contact-section { gap: clamp(1rem, 2.6vh, 1.75rem); }
  .cyra-contact-heading { font-size: clamp(1.75rem, 2.85vw, 2.95rem); }
  .cyra-contact-email { font-size: clamp(0.9rem, 1.18vw, 1.24rem); }
  .cyra-contact-socials { gap: clamp(11px, 1.2vw, 16px); }
  .cyra-c2-social-link {
    width: clamp(33px, 2.65vw, 41px);
    height: clamp(33px, 2.65vw, 41px);
  }
}

@media (orientation: landscape) and (max-height: 540px) {
  .cyra-card2-inner {
    gap: 3.25rem;
    padding: calc(7.98% + 0.5rem) 2rem 0.85rem;
  }
  .cyra-disc-grid { column-gap: 1.5rem; }
  .cyra-disc-col { gap: 0.25rem; }
  .cyra-disc-head { gap: 0.34rem; }
  .cyra-disc-index { font-size: 0.54rem; }
  .cyra-disc-title { font-size: 0.7rem; }
  .cyra-disc-desc { font-size: 0.6rem; line-height: 1.34; }
  .cyra-contact-section { gap: 0.5rem; }
  .cyra-contact-links-wrap { gap: 0.55rem; }
  .cyra-contact-heading { font-size: 1.28rem; }
  .cyra-contact-email { font-size: 0.76rem; }
  .cyra-c2-social-link { width: 28px; height: 28px; }
}

/* =====================================================================
   CARD 3: EXPERIENCES & EDUCATION TIMELINE
   ===================================================================== */
.cyra-exp-section {
  position: relative;
  width: 100%;
  background-color: transparent;
  overflow: visible;
}

.cyra-exp-sticky-bg {
  position: sticky;
  top: calc(40dvh - var(--cyra-tab-overlap));
  z-index: 1;
  width: 100%;
  height: calc(60dvh + var(--cyra-tab-overlap));
  margin-bottom: calc(-60dvh - var(--cyra-tab-overlap));
  overflow: visible;
  pointer-events: none;
  filter:
    drop-shadow(0 -12px 26px rgba(3, 16, 28, 0.36))
    drop-shadow(0 -2px 6px rgba(3, 16, 28, 0.22));
  transform: translateZ(0);
}

.cyra-exp-sticky-content {
  position: sticky;
  top: calc(40dvh - var(--cyra-tab-overlap));
  z-index: 10;
  width: 100%;
  height: calc(60dvh + var(--cyra-tab-overlap));
  margin-bottom: calc(-60dvh - var(--cyra-tab-overlap));
  overflow: visible;
  pointer-events: none;
  transform: translateZ(0);
}

.cyra-exp-sticky-outline {
  position: sticky;
  top: calc(40dvh - var(--cyra-tab-overlap));
  z-index: 30;
  width: 100%;
  height: calc(60dvh + var(--cyra-tab-overlap));
  margin-bottom: calc(-60dvh - var(--cyra-tab-overlap));
  overflow: visible;
  pointer-events: none;
  transform: translateZ(0);
}

.cyra-exp-scroll-spacer {
  position: relative;
  width: 100%;
  min-height: calc(60dvh + var(--cyra-tab-overlap));
  pointer-events: none;
}

.cyra-exp-flip {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: visible;
  transform: scaleX(-1);
}

.cyra-exp-bg-frame,
.cyra-exp-content-frame {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -21.8364%;
  width: 144.2025%;
  overflow: hidden;
  -webkit-mask-repeat: no-repeat, no-repeat;
  mask-repeat: no-repeat, no-repeat;
  -webkit-mask-size: 100% auto, 70.6735% 100%;
  mask-size: 100% auto, 70.6735% 100%;
  -webkit-mask-position:
    0% var(--exp-mask-y, -4.5%),
    45.4418% var(--exp-mask-fill-y, 85%);
  mask-position:
    0% var(--exp-mask-y, -4.5%),
    45.4418% var(--exp-mask-fill-y, 85%);
  -webkit-mask-mode: alpha, alpha;
  mask-mode: alpha, alpha;
  -webkit-mask-composite: source-over;
  mask-composite: add;
}

.cyra-exp-bg-frame {
  background-color: #050608;
}

.cyra-exp-content-frame {
  background-color: transparent;
}

.cyra-exp-bg-align {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 15.1429%;
  width: 69.3469%;
}

.cyra-exp-bg-unflip {
  position: relative;
  width: 100%;
  height: 100%;
  transform: scaleX(-1);
}

.cyra-next-bg-wrap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  will-change: transform;
}

.cyra-next-bg {
  position: absolute;
  left: -5%;
  top: 0;
  width: 110%;
  max-width: none;
  height: 100dvh;
  object-fit: cover;
  object-position: center;
  filter: grayscale(100%) brightness(0.52) contrast(1.7);
  transform: translateZ(0);
  user-select: none;
  -webkit-user-select: none;
}

.cyra-exp-bg-scrim {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.34);
}

.cyra-exp-track-wrap {
  position: relative;
  width: 100%;
  will-change: transform;
  pointer-events: auto;
}

.cyra-exp-track {
  --tl-rail-w: clamp(3.15rem, 14vw, 4.25rem);
  --tl-gap: clamp(1.1rem, 4.5vw, 1.85rem);
  --tl-entry-pad-y: clamp(1.55rem, 3.6dvh, 2.15rem);
  --tl-cap-h: 16dvh;
  --tl-tail-h: 34dvh;
  width: 100%;
  contain: layout style;
  padding:
    7.98%
    max(2.65rem, env(safe-area-inset-right))
    0
    max(2.65rem, env(safe-area-inset-left));
}

.cyra-tl-cap-row,
.cyra-tl-tail-row,
.cyra-tl-row {
  display: grid;
  grid-template-columns: var(--tl-rail-w) minmax(0, 1fr);
  column-gap: var(--tl-gap);
  align-items: stretch;
}

.cyra-tl-cap-row { height: var(--tl-cap-h); }
.cyra-tl-tail-row { height: var(--tl-tail-h); }

.cyra-tl-group-rows {
  display: flex;
  flex-direction: column;
}

.cyra-tl-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100%;
}

.cyra-tl-line {
  width: 2px;
  flex: 1 1 auto;
  min-height: 0.9rem;
  background-color: #ffffff;
  will-change: opacity;
}

.cyra-tl-line-cap,
.cyra-tl-line-tail {
  min-height: 100%;
}

.cyra-tl-year {
  display: inline-block;
  flex-shrink: 0;
  padding-block: 0.4rem;
  font-size: clamp(0.78rem, 3vw, 1rem);
  line-height: 1;
  letter-spacing: -0.02em;
  color: #c6e0f1;
  transform-origin: center center;
  will-change: transform, opacity;
}

.cyra-tl-entry-cell {
  display: flex;
  align-items: center;
  padding-block: var(--tl-entry-pad-y);
}

.cyra-tl-row-milestone .cyra-tl-entry-cell {
  min-height: calc(var(--tl-entry-pad-y) * 2.15);
}

.cyra-tl-entry {
  transform-origin: left center;
  will-change: transform, opacity;
}

.cyra-tl-title {
  margin: 0;
  font-size: clamp(0.88rem, 3.5vw, 1.16rem);
  line-height: 1.16;
  letter-spacing: -0.02em;
  color: #83c6f9;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.45);
}

.cyra-tl-role {
  margin: 0.16rem 0 0;
  font-size: clamp(0.74rem, 2.85vw, 0.94rem);
  line-height: 1.25;
  font-style: italic;
  color: #ffffff;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.36);
}

@media (min-width: 640px) and (orientation: portrait) {
  .cyra-exp-track {
    --tl-rail-w: clamp(4.75rem, 11vw, 6.25rem);
    --tl-gap: clamp(2.15rem, 4.5vw, 3.25rem);
    --tl-entry-pad-y: 2.25rem;
    --tl-cap-h: 16dvh;
    --tl-tail-h: 34dvh;
    max-width: 48rem;
    margin-inline: auto;
    padding: 7.98% 5.5rem 0;
  }
  .cyra-tl-year { font-size: clamp(1.02rem, 1.95vw, 1.3rem); }
  .cyra-tl-title { font-size: clamp(1.22rem, 2.4vw, 1.6rem); }
  .cyra-tl-role { font-size: clamp(0.94rem, 1.8vw, 1.18rem); }
}

@media (orientation: landscape) {
  .cyra-hero-overlay-shell,
  .cyra-heading-shell,
  .cyra-nav-shell {
    width: 40%;
    height: 100dvh;
  }

  .cyra-exp-sticky-bg,
  .cyra-exp-sticky-content,
  .cyra-exp-sticky-outline {
    top: 0;
    height: 100dvh;
    margin-bottom: -100dvh;
  }

  .cyra-exp-scroll-spacer {
    min-height: 100dvh;
  }

  .cyra-exp-flip,
  .cyra-exp-bg-unflip,
  .cyra-exp-outline-stage {
    transform: none;
  }

  .cyra-next-bg {
    left: -68.333333%;
    top: 0;
    width: 170%;
    height: 100dvh;
  }

  .cyra-exp-track {
    --tl-rail-w: clamp(4.5rem, 6vw, 6.25rem);
    --tl-gap: clamp(1.65rem, 2.6vw, 3rem);
    --tl-entry-pad-y: clamp(1.9rem, 3.8dvh, 2.75rem);
    --tl-cap-h: 24dvh;
    --tl-tail-h: 50dvh;
    width: 100%;
    max-width: 58rem;
    margin-inline: auto;
    padding:
      0
      max(clamp(2.5rem, 5.5vw, 6.5rem), env(safe-area-inset-right))
      0
      clamp(2.25rem, 5vw, 5.5rem);
  }

  .cyra-tl-line { width: 2.5px; }
  .cyra-tl-year { padding-block: 0.5rem; font-size: clamp(0.92rem, 1.18vw, 1.24rem); }
  .cyra-tl-title { font-size: clamp(1.04rem, 1.42vw, 1.46rem); }
  .cyra-tl-role { font-size: clamp(0.84rem, 1.05vw, 1.08rem); margin-top: 0.2rem; }
}

@media (orientation: landscape) and (max-height: 540px) {
  .cyra-exp-track {
    --tl-rail-w: 3.5rem;
    --tl-gap: 1.35rem;
    --tl-entry-pad-y: 1.3rem;
    --tl-cap-h: 18dvh;
    --tl-tail-h: 48dvh;
    padding: 0 2.5rem 0 2rem;
  }
  .cyra-tl-year { font-size: 0.84rem; }
  .cyra-tl-title { font-size: 0.9rem; }
  .cyra-tl-role { font-size: 0.74rem; }
}

@media (min-width: 1920px) and (orientation: landscape) {
  .cyra-exp-track { max-width: 64rem; }
}

/* =====================================================================
   CARD 4: TACTILE PAPER ACHIEVEMENTS
   ===================================================================== */
.cyra-awards-stage {
  position: relative;
  z-index: 15;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 60dvh;
  padding:
    clamp(0.85rem, 2.2dvh, 1.65rem)
    max(clamp(1.5rem, 6vw, 2.5rem), env(safe-area-inset-right))
    clamp(0.95rem, 2.6dvh, 1.85rem)
    max(clamp(1.5rem, 6vw, 2.5rem), env(safe-area-inset-left));
  pointer-events: none;
}

.cyra-awards-paper {
  position: relative;
  width: min(86vw, 30rem);
  color: #083651;
  transform-origin: center 62%;
  will-change: transform, opacity;
  pointer-events: auto;
  box-shadow:
    0 26px 54px -14px rgba(3, 16, 28, 0.56),
    0 10px 24px -8px rgba(3, 16, 28, 0.36);
}

.cyra-paper-tex-clip {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background-color: #f4f1ea;
  background-image:
    radial-gradient(ellipse at 18% 12%, rgba(255, 255, 255, 0.72) 0%, transparent 56%),
    radial-gradient(ellipse at 86% 88%, rgba(226, 219, 206, 0.5) 0%, transparent 60%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.065'/%3E%3C/svg%3E");
}

.cyra-paper-tint {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    165deg,
    rgba(255, 255, 255, 0.34) 0%,
    rgba(244, 241, 236, 0.2) 55%,
    rgba(218, 226, 234, 0.16) 100%
  );
  pointer-events: none;
}

.cyra-awards-content {
  position: relative;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: clamp(0.45rem, 1.35dvh, 0.95rem);
  padding: clamp(1rem, 2.5dvh, 1.75rem) clamp(1.1rem, 4.2vw, 2.1rem);
}

.cyra-awards-header {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.cyra-awards-kicker {
  margin: 0;
  font-size: clamp(0.58rem, 2vw, 0.72rem);
  line-height: 1.2;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(8, 54, 81, 0.65);
}

.cyra-awards-heading {
  margin: 0;
  font-size: clamp(1.08rem, 4.1vw, 1.65rem);
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: #083651;
}

.cyra-awards-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.cyra-awards-row {
  display: grid;
  grid-template-columns: 1.45rem minmax(0, 1fr);
  column-gap: 0.5rem;
  align-items: baseline;
  padding-block: clamp(0.32rem, 0.85dvh, 0.6rem);
}

.cyra-awards-index {
  font-size: clamp(0.6rem, 2vw, 0.76rem);
  line-height: 1.2;
  color: #a8205a;
}

.cyra-awards-body {
  display: flex;
  flex-direction: column;
  gap: 0.08rem;
}

.cyra-awards-title {
  margin: 0;
  font-size: clamp(0.73rem, 2.75vw, 0.94rem);
  line-height: 1.22;
  letter-spacing: -0.015em;
  color: #083651;
}

.cyra-awards-detail {
  margin: 0;
  font-size: clamp(0.63rem, 2.3vw, 0.8rem);
  line-height: 1.26;
  font-style: italic;
  color: #162e42;
}

@media (min-width: 640px) and (orientation: portrait) {
  .cyra-awards-stage { padding: 2rem 3rem; }
  .cyra-awards-paper { width: min(82vw, 37rem); }
  .cyra-awards-content { gap: 1.05rem; padding: 2.1rem 2.6rem; }
  .cyra-awards-kicker { font-size: 0.76rem; }
  .cyra-awards-heading { font-size: clamp(1.55rem, 3.4vw, 2.1rem); }
  .cyra-awards-row {
    grid-template-columns: 1.85rem minmax(0, 1fr);
    column-gap: 0.75rem;
    padding-block: 0.62rem;
  }
  .cyra-awards-index { font-size: 0.8rem; }
  .cyra-awards-title { font-size: clamp(0.96rem, 1.9vw, 1.16rem); }
  .cyra-awards-detail { font-size: clamp(0.8rem, 1.55vw, 0.96rem); }
}

@media (orientation: landscape) {
  .cyra-awards-stage {
    min-height: 100dvh;
    padding: clamp(1.75rem, 5vh, 4rem) clamp(2rem, 4.8vw, 5.5rem);
  }
  .cyra-awards-paper { width: 100%; max-width: 44rem; }
  .cyra-awards-content {
    gap: clamp(0.85rem, 2.2vh, 1.5rem);
    padding: clamp(1.85rem, 4.5vh, 3.25rem) clamp(2rem, 4vw, 3.5rem);
  }
  .cyra-awards-kicker { font-size: clamp(0.68rem, 0.85vw, 0.82rem); }
  .cyra-awards-heading { font-size: clamp(1.5rem, 2.35vw, 2.35rem); }
  .cyra-awards-row {
    grid-template-columns: 2rem minmax(0, 1fr);
    column-gap: 0.85rem;
    padding-block: clamp(0.48rem, 1.25vh, 0.85rem);
  }
  .cyra-awards-index { font-size: clamp(0.72rem, 0.92vw, 0.86rem); }
  .cyra-awards-title { font-size: clamp(0.92rem, 1.24vw, 1.24rem); }
  .cyra-awards-detail { font-size: clamp(0.78rem, 0.98vw, 0.98rem); }
}

@media (orientation: landscape) and (max-height: 540px) {
  .cyra-awards-stage { padding: 0.85rem 2rem; }
  .cyra-awards-paper { max-width: 34rem; }
  .cyra-awards-content { gap: 0.45rem; padding: 0.95rem 1.45rem; }
  .cyra-awards-kicker { font-size: 0.58rem; }
  .cyra-awards-heading { font-size: 1.15rem; }
  .cyra-awards-row {
    grid-template-columns: 1.45rem minmax(0, 1fr);
    column-gap: 0.5rem;
    padding-block: 0.28rem;
  }
  .cyra-awards-index { font-size: 0.62rem; }
  .cyra-awards-title { font-size: 0.78rem; line-height: 1.16; }
  .cyra-awards-detail { font-size: 0.66rem; line-height: 1.18; }
}

@media (prefers-reduced-motion: reduce) {
  .cyra-awards-paper {
    transform: rotate(-2.4deg) !important;
    opacity: 1 !important;
  }
}

/* =====================================================================
   FRAMER HOLDERS: TOP NAV (z:65) & FOOTER (z:60)
   ===================================================================== */
.cyra-top-pill-shell {
  position: fixed;
  top: max(16px, calc(env(safe-area-inset-top) + 10px));
  left: 0;
  right: 0;
  z-index: 65;
  pointer-events: none;
}

@media (orientation: landscape) and (min-height: 541px) {
  .cyra-top-pill-shell {
    top: max(clamp(16px, 2.2dvh, 26px), calc(env(safe-area-inset-top) + 10px));
  }
}

@media (orientation: landscape) and (max-height: 540px) {
  .cyra-top-pill-shell {
    top: max(10px, calc(env(safe-area-inset-top) + 6px));
  }
}

.cyra-framer-nav-wrap {
  width: 100%;
  display: flex;
  justify-content: center;
  padding-inline: 12px;
  pointer-events: none;
}

.cyra-framer-nav-slot-inner {
  pointer-events: auto;
}

.cyra-framer-nav-holder {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: min(324px, calc(100vw - 24px));
  height: 47px;
  padding: 0 18px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.56);
  backdrop-filter: blur(20px) saturate(165%);
  -webkit-backdrop-filter: blur(20px) saturate(165%);
  border: 1.5px dashed rgba(16, 38, 56, 0.34);
  box-shadow:
    0 10px 30px rgba(15, 23, 42, 0.1),
    0 2px 6px rgba(15, 23, 42, 0.05);
  color: #102638;
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  pointer-events: auto;
  user-select: none;
  -webkit-user-select: none;
}

.cyra-framer-slot-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: #d95489;
}

.cyra-framer-nav-label-short { display: none; }

@media (orientation: portrait) and (max-width: 480px) {
  .cyra-framer-nav-holder {
    width: auto;
    min-width: 132px;
    padding: 0 14px;
  }
  .cyra-framer-nav-label-full { display: none; }
  .cyra-framer-nav-label-short { display: inline; }
}

.cyra-framer-footer-holder {
  position: sticky;
  top: 0;
  z-index: 60;
  width: 100%;
  min-height: 100dvh;
  margin-top: -100dvh;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: stretch;
  padding: 0;
  background: transparent;
  color: #f983b1;
  box-sizing: border-box;
  overflow: visible;
}

.cyra-framer-footer-holder--empty {
  padding:
    max(clamp(20px, 4dvh, 42px), env(safe-area-inset-top))
    max(clamp(20px, 4vw, 56px), env(safe-area-inset-right))
    max(clamp(20px, 4dvh, 42px), env(safe-area-inset-bottom))
    max(clamp(20px, 4vw, 56px), env(safe-area-inset-left));
  background: radial-gradient(circle at 50% 35%, #163249 0%, #0c2131 68%, #081824 100%);
}

.cyra-framer-footer-slot-inner {
  position: relative;
  flex: 1 1 auto;
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: stretch;
}

.cyra-framer-footer-slot-inner > * {
  flex: 1 1 auto !important;
  width: 100% !important;
  min-width: 100% !important;
  min-height: 100% !important;
  max-width: none !important;
}

.cyra-framer-footer-frame {
  position: relative;
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  border: 1.5px dashed rgba(249, 131, 177, 0.34);
  border-radius: 12px;
  background: rgba(16, 38, 56, 0.35);
}

.cyra-framer-corner {
  position: absolute;
  width: 14px;
  height: 14px;
  border-color: rgba(241, 198, 238, 0.65);
  border-style: solid;
  pointer-events: none;
}

.cyra-framer-corner--tl { top: -1px; left: -1px; border-width: 2px 0 0 2px; border-top-left-radius: 12px; }
.cyra-framer-corner--tr { top: -1px; right: -1px; border-width: 2px 2px 0 0; border-top-right-radius: 12px; }
.cyra-framer-corner--bl { bottom: -1px; left: -1px; border-width: 0 0 2px 2px; border-bottom-left-radius: 12px; }
.cyra-framer-corner--br { bottom: -1px; right: -1px; border-width: 0 2px 2px 0; border-bottom-right-radius: 12px; }

.cyra-framer-footer-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.45rem;
  max-width: 26rem;
}

.cyra-framer-footer-icon {
  width: 26px;
  height: 26px;
  margin-bottom: 0.25rem;
  color: #f983b1;
}

.cyra-framer-footer-kicker {
  margin: 0;
  font-size: clamp(0.66rem, 1vw, 0.78rem);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(241, 198, 238, 0.78);
}

.cyra-framer-footer-title {
  margin: 0;
  font-size: clamp(1.35rem, 2.5vw, 2.1rem);
  letter-spacing: -0.025em;
  line-height: 1.1;
  color: #f983b1;
}

.cyra-framer-footer-note {
  margin: 0.15rem 0 0;
  font-size: clamp(0.72rem, 1.05vw, 0.85rem);
  line-height: 1.4;
  color: rgba(243, 220, 233, 0.76);
}

/* =====================================================================
   SCATTERED EDGE & CORNER STICKERS
   ===================================================================== */
.cyra-sticker-layer {
  position: absolute;
  inset: 0;
  z-index: 12;
  overflow: hidden;
  pointer-events: none;
}

.cyra-sticker-layer--paper {
  z-index: 3;
  overflow: visible;
}

.cyra-sticker {
  position: absolute;
  height: auto;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
  filter: drop-shadow(0 6px 12px rgba(6, 22, 36, 0.2));
  will-change: transform;
  animation: cyra-sticker-float var(--stk-dur, 7.5s) ease-in-out var(--stk-delay, 0s) infinite;
}

@keyframes cyra-sticker-float {
  0%, 100% {
    transform: rotate(var(--stk-rot, 0deg)) translateY(0px);
  }
  50% {
    transform: rotate(calc(var(--stk-rot, 0deg) + 2deg)) translateY(-3.5px);
  }
}

.cyra-stk-flower { top: 2.5%; right: -2.2%; width: clamp(54px, 14vw, 76px); --stk-rot: 14deg; --stk-dur: 7.4s; }
.cyra-stk-light-star { bottom: 5.5%; left: -1.8%; width: clamp(46px, 12vw, 66px); --stk-rot: -13deg; --stk-dur: 6.8s; --stk-delay: -1.6s; }
.cyra-stk-cloud { bottom: 4.5%; right: 1.8%; width: clamp(62px, 16vw, 88px); --stk-rot: -6deg; --stk-dur: 8.8s; --stk-delay: -3.2s; }
.cyra-stk-yellow-star { top: calc(7.98% + 1.5%); left: 1.2%; width: clamp(44px, 11.5vw, 62px); --stk-rot: -15deg; --stk-dur: 6.4s; --stk-delay: -0.9s; }
.cyra-stk-heart { top: 46%; right: -1.8%; width: clamp(44px, 11vw, 62px); --stk-rot: 15deg; --stk-dur: 7.9s; --stk-delay: -2.4s; }
.cyra-stk-button { bottom: 4%; right: 3%; width: clamp(48px, 12vw, 68px); --stk-rot: 11deg; --stk-dur: 8.2s; --stk-delay: -4.1s; }
.cyra-stk-boom { top: calc(7.98% + 4.5%); right: -1.5%; width: clamp(58px, 15vw, 84px); --stk-rot: 12deg; --stk-dur: 7.2s; --stk-delay: -1.2s; }
.cyra-stk-pencil { bottom: 3.5%; left: -1.8%; width: clamp(58px, 15vw, 82px); --stk-rot: -24deg; --stk-dur: 8.6s; --stk-delay: -2.9s; }
.cyra-stk-apple { bottom: -14px; left: -20px; width: clamp(78px, 18vw, 108px); --stk-rot: -10deg; --stk-dur: 7.6s; --stk-delay: -0.5s; }
.cyra-stk-dog { top: 4px; right: 6px; width: clamp(92px, 21vw, 128px); --stk-rot: 7deg; --stk-dur: 8.4s; --stk-delay: -3.5s; }

@media (orientation: landscape) {
  .cyra-stk-flower { top: 4%; right: 2%; width: clamp(72px, 6.4vw, 108px); }
  .cyra-stk-light-star { bottom: 6%; left: 2%; width: clamp(60px, 5.2vw, 88px); }
  .cyra-stk-cloud { bottom: 5%; right: 3%; width: clamp(84px, 7.6vw, 128px); }
  .cyra-stk-yellow-star { top: calc(7.98% + 2.5%); right: 2.5%; left: auto; width: clamp(60px, 5.2vw, 88px); --stk-rot: 16deg; }
  .cyra-stk-heart { top: 47%; left: 1.5%; right: auto; width: clamp(56px, 4.8vw, 82px); --stk-rot: -15deg; }
  .cyra-stk-button { bottom: 5%; right: 3.2%; width: clamp(64px, 5.6vw, 94px); }
  .cyra-stk-boom { top: calc(7.98% + 4%); right: 2.2%; width: clamp(80px, 7vw, 120px); }
  .cyra-stk-pencil { bottom: 5%; left: 1.8%; width: clamp(78px, 6.8vw, 114px); }
  .cyra-stk-apple { bottom: -18px; left: -24px; width: clamp(88px, 7.6vw, 124px); }
  .cyra-stk-dog { top: 8px; right: 10px; width: clamp(104px, 8.8vw, 144px); }
}

@media (orientation: landscape) and (max-height: 540px) {
  .cyra-stk-flower,
  .cyra-stk-light-star,
  .cyra-stk-cloud,
  .cyra-stk-yellow-star,
  .cyra-stk-heart,
  .cyra-stk-button,
  .cyra-stk-boom,
  .cyra-stk-pencil {
    width: 44px;
  }
  .cyra-stk-apple { bottom: -12px; left: -16px; width: 60px; }
  .cyra-stk-dog { top: 4px; right: 6px; width: 68px; }
}

@media (prefers-reduced-motion: reduce) {
  .cyra-sticker {
    animation: none;
    transform: rotate(var(--stk-rot, 0deg));
  }
}
`

function CardStickers({
    items,
    className = "",
}: {
    items: StickerPlacement[]
    className?: string
}) {
    return (
        <div
            className={`cyra-sticker-layer ${className}`}
            aria-hidden="true"
        >
            {items.map((sticker) => (
                <img
                    key={sticker.id}
                    src={sticker.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className={`cyra-sticker ${sticker.className}`}
                />
            ))}
        </div>
    )
}

function StickyCard({
    children,
    className = "",
    targetTop = 0,
    zIndexClass = "",
    ariaLabel,
}: {
    children?: React.ReactNode
    className?: string
    targetTop?: number
    zIndexClass?: string
    ariaLabel?: string
}) {
    const ref = useRef<HTMLElement>(null)
    const [computedTop, setComputedTop] = useState<number>(targetTop)

    useEffect(() => {
        if (typeof window === "undefined") return
        const el = ref.current
        if (!el) return

        const updateTop = () => {
            const viewportH =
                window.visualViewport?.height ?? window.innerHeight
            const cardH = el.getBoundingClientRect().height
            const nextTop =
                cardH > viewportH - targetTop + 2 ? viewportH - cardH : targetTop
            setComputedTop((prev) =>
                Math.abs(prev - nextTop) > 1 ? Math.round(nextTop) : prev
            )
        }

        updateTop()
        let ro: ResizeObserver | null = null
        if (typeof ResizeObserver !== "undefined") {
            ro = new ResizeObserver(updateTop)
            ro.observe(el)
        }
        window.addEventListener("resize", updateTop, { passive: true })
        window.visualViewport?.addEventListener("resize", updateTop, {
            passive: true,
        })

        return () => {
            ro?.disconnect()
            window.removeEventListener("resize", updateTop)
            window.visualViewport?.removeEventListener("resize", updateTop)
        }
    }, [targetTop])

    return (
        <section
            ref={ref}
            aria-label={ariaLabel}
            style={{ top: `${computedTop}px` }}
            className={`cyra-sticky-card ${zIndexClass} ${className}`}
        >
            {children}
        </section>
    )
}

function FolderCardSurface({
    maskUrl,
    outlineUrl,
    color,
    variant,
}: {
    maskUrl: string
    outlineUrl?: string
    color: string
    variant: "card1" | "card2"
}) {
    const maskStyle: React.CSSProperties = {
        backgroundColor: color,
        WebkitMaskImage: `url("${maskUrl}")`,
        maskImage: `url("${maskUrl}")`,
    }

    return (
        <>
            <div
                className={`cyra-folder-surface cyra-folder-surface--${variant}`}
                aria-hidden="true"
            >
                <div className="cyra-folder-mask-full">
                    <div className="cyra-folder-cap" style={maskStyle} />
                    <div
                        className="cyra-folder-body"
                        style={{ backgroundColor: color }}
                    />
                </div>
            </div>
            {outlineUrl ? (
                <div
                    className="cyra-folder-outline-stage cyra-card2-outline-stage"
                    aria-hidden="true"
                >
                    <img
                        src={outlineUrl}
                        alt=""
                        className="cyra-folder-outline-img"
                        draggable={false}
                        referrerPolicy="no-referrer"
                    />
                </div>
            ) : null}
        </>
    )
}

function HeroBrushOverlay({
    panelRef,
}: {
    panelRef: React.RefObject<HTMLElement | null>
}) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const cursorRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (typeof window === "undefined") return
        if (RenderTarget.current() === RenderTarget.canvas) return

        const panel = panelRef.current
        const canvas = canvasRef.current
        const cursor = cursorRef.current
        if (!panel || !canvas || !cursor) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const mask = document.createElement("canvas")
        const mctx = mask.getContext("2d")
        const buf = document.createElement("canvas")
        const bctx = buf.getContext("2d")
        if (!mctx || !bctx) return

        const motionMQ = window.matchMedia("(prefers-reduced-motion: reduce)")
        const portraitMQ = window.matchMedia("(orientation: portrait)")
        let reducedMotion = motionMQ.matches
        let shouldAutoPlay = detectMobile()
        let isVisible = true

        let isBackLoaded = false
        let needsRender = false
        let width = 0
        let height = 0
        let dpr = 1

        const stamps: Stamp[] = []
        let last: { x: number; y: number } | null = null
        let lastMove = -AUTO_WANDER_IDLE_MS
        let autoT = 0
        let prevNow = performance.now()
        let rafId = 0

        const back = new Image()
        back.referrerPolicy = "no-referrer"
        back.onload = () => {
            isBackLoaded = true
            if (stamps.length > 0) {
                needsRender = true
                scheduleFrame()
            }
        }
        back.src = HERO_BACK_SRC
        if (back.complete && back.naturalWidth > 0) {
            isBackLoaded = true
        }

        function drawSplitBack(
            c: CanvasRenderingContext2D,
            cw: number,
            ch: number
        ) {
            if (
                !back.naturalWidth ||
                !back.naturalHeight ||
                cw <= 0 ||
                ch <= 0
            )
                return
            const ir = back.naturalWidth / back.naturalHeight
            const isWideMatch = ir >= 1.25
            const isPortrait = portraitMQ.matches

            const targetW = isWideMatch ? (isPortrait ? cw : cw * 2.5) : cw
            const targetH = isWideMatch ? (isPortrait ? ch * 2.5 : ch) : ch
            const tr = targetW / targetH

            let dw: number
            let dh: number
            if (ir > tr) {
                dh = targetH
                dw = dh * ir
            } else {
                dw = targetW
                dh = dw / ir
            }

            const dx = (targetW - dw) / 2
            const dy = (targetH - dh) / 2
            c.drawImage(back, dx, dy, dw, dh)
        }

        function hideCursor() {
            cursor!.style.opacity = "0"
        }

        function syncAutoMode() {
            const nextAuto = detectMobile()
            if (nextAuto !== shouldAutoPlay) {
                shouldAutoPlay = nextAuto
                if (shouldAutoPlay) {
                    hideCursor()
                }
                scheduleFrame()
            }
        }

        function resize() {
            const rect = panel!.getBoundingClientRect()
            dpr = Math.min(window.devicePixelRatio || 1, 2)
            width = rect.width
            height = rect.height
            const pw = Math.max(1, Math.round(width * dpr))
            const ph = Math.max(1, Math.round(height * dpr))
            canvas!.width = mask.width = buf.width = pw
            canvas!.height = mask.height = buf.height = ph
            needsRender = stamps.length > 0
            syncAutoMode()
            scheduleFrame()
        }

        function isClientInsidePanel(clientX: number, clientY: number) {
            const rect = panel!.getBoundingClientRect()
            return (
                rect.width > 0 &&
                rect.height > 0 &&
                clientX >= rect.left &&
                clientX <= rect.right &&
                clientY >= rect.top &&
                clientY <= rect.bottom
            )
        }

        function isCoveredByDeckOrFooter(clientX: number, clientY: number) {
            const deckEl = document.querySelector(".cyra-deck-col")
            const footerEl = document.getElementById("footer-section")
            if (footerEl) {
                const fRect = footerEl.getBoundingClientRect()
                if (clientY >= fRect.top && clientY <= fRect.bottom) return true
            }
            if (portraitMQ.matches && deckEl) {
                const rect = panel!.getBoundingClientRect()
                if (clientY > rect.bottom) return true
            } else if (!portraitMQ.matches) {
                const rect = panel!.getBoundingClientRect()
                if (clientX > rect.right) return true
            }
            return false
        }

        function addStamp(x: number, y: number, now: number) {
            const scaleRef = Math.max(Math.min(width, height), 240)
            const compact = shouldAutoPlay || window.innerWidth < 1280
            const base = scaleRef * (compact ? 0.085 : 0.115)
            const lobes: StampLobe[] = []
            const count = 3 + ((Math.random() * 3) | 0)
            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2
                const dist = Math.random() * base * 0.45
                lobes.push({
                    dx: Math.cos(angle) * dist,
                    dy: Math.sin(angle) * dist,
                    r: base * (0.45 + Math.random() * 0.55),
                })
            }
            stamps.push({ x, y, t: now, lobes })
            needsRender = true
            scheduleFrame()
        }

        function pointerTo(clientX: number, clientY: number, now: number) {
            const rect = panel!.getBoundingClientRect()
            const x = clientX - rect.left
            const y = clientY - rect.top
            if (last) {
                const dist = Math.hypot(x - last.x, y - last.y)
                const scaleRef = Math.max(Math.min(width, height), 240)
                const step =
                    scaleRef *
                    (shouldAutoPlay || window.innerWidth < 1280
                        ? 0.022
                        : 0.032)
                const n = Math.min(40, Math.floor(dist / step))
                for (let i = 1; i <= n; i++) {
                    const ratio = i / n
                    addStamp(
                        last.x + (x - last.x) * ratio,
                        last.y + (y - last.y) * ratio,
                        now
                    )
                }
            }
            addStamp(x, y, now)
            last = { x, y }
            lastMove = now
        }

        function moveCursor(
            clientX: number,
            clientY: number,
            overInteractive: boolean
        ) {
            if (shouldAutoPlay || window.innerWidth < 1280 || overInteractive) {
                hideCursor()
                return
            }
            cursor!.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
            cursor!.style.opacity = "1"
        }

        const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return
            if (
                !isVisible ||
                !isClientInsidePanel(e.clientX, e.clientY) ||
                isCoveredByDeckOrFooter(e.clientX, e.clientY)
            ) {
                last = null
                hideCursor()
                return
            }
            const target = e.target as HTMLElement | null
            const overInteractive = Boolean(target && target.closest("a, button"))
            pointerTo(e.clientX, e.clientY, performance.now())
            moveCursor(e.clientX, e.clientY, overInteractive)
        }

        const onPointerDown = (e: PointerEvent) => {
            if (e.pointerType === "touch") return
            if (
                !isVisible ||
                !isClientInsidePanel(e.clientX, e.clientY) ||
                isCoveredByDeckOrFooter(e.clientX, e.clientY)
            ) {
                last = null
                hideCursor()
                return
            }
            const target = e.target as HTMLElement | null
            const overInteractive = Boolean(target && target.closest("a, button"))
            last = null
            pointerTo(e.clientX, e.clientY, performance.now())
            moveCursor(e.clientX, e.clientY, overInteractive)
        }

        const onPointerLeave = () => {
            last = null
            hideCursor()
        }

        const onPointerUpOrCancel = (e: PointerEvent) => {
            if (e.pointerType === "touch") return
            last = null
        }

        const onTouchStart = (e: TouchEvent) => {
            if (e.touches.length === 0 || !isVisible) return
            const t = e.touches[0]
            if (
                !isClientInsidePanel(t.clientX, t.clientY) ||
                isCoveredByDeckOrFooter(t.clientX, t.clientY)
            ) {
                return
            }
            last = null
            pointerTo(t.clientX, t.clientY, performance.now())
        }

        const onTouchMove = (e: TouchEvent) => {
            if (e.touches.length === 0 || !isVisible) return
            const t = e.touches[0]
            if (
                !isClientInsidePanel(t.clientX, t.clientY) ||
                isCoveredByDeckOrFooter(t.clientX, t.clientY)
            ) {
                last = null
                return
            }
            pointerTo(t.clientX, t.clientY, performance.now())
        }

        const onTouchEnd = () => {
            last = null
        }

        const onScrollCheck = () => {
            if (!isVisible) hideCursor()
        }

        window.addEventListener("pointermove", onPointerMove, { passive: true })
        window.addEventListener("pointerdown", onPointerDown, { passive: true })
        document.addEventListener("pointerleave", onPointerLeave)
        window.addEventListener("pointerup", onPointerUpOrCancel)
        window.addEventListener("pointercancel", onPointerUpOrCancel)
        window.addEventListener("scroll", onScrollCheck, { passive: true })
        window.addEventListener("touchstart", onTouchStart, { passive: true })
        window.addEventListener("touchmove", onTouchMove, { passive: true })
        window.addEventListener("touchend", onTouchEnd, { passive: true })
        window.addEventListener("touchcancel", onTouchEnd, { passive: true })

        const onMotionMQChange = (e: MediaQueryListEvent) => {
            reducedMotion = e.matches
        }
        motionMQ.addEventListener?.("change", onMotionMQChange)

        function autoWander(now: number, dt: number) {
            if (now - lastMove < AUTO_WANDER_IDLE_MS) return
            if (width <= 0 || height <= 0) return
            autoT += dt
            const x = width * (0.5 + Math.sin(autoT * 1.25) * 0.28)
            const y = height * (0.52 + Math.sin(autoT * 0.9 + 1) * 0.24)
            if (
                last &&
                Math.hypot(x - last.x, y - last.y) > width * 0.015
            ) {
                addStamp(x, y, now)
                last = { x, y }
            } else if (!last) {
                addStamp(x, y, now)
                last = { x, y }
            }
        }

        function renderFrame(now: number) {
            rafId = 0
            const dt = Math.min((now - prevNow) / 1000, 0.05)
            prevNow = now

            if (shouldAutoPlay && isVisible && !reducedMotion) {
                autoWander(now, dt)
            }

            const hadStamps = stamps.length > 0
            while (stamps.length > 0 && now - stamps[0].t > STAMP_LIFE_MS) {
                stamps.shift()
            }
            if (hadStamps) needsRender = true

            if (needsRender) {
                ctx!.setTransform(1, 0, 0, 1, 0, 0)
                ctx!.globalCompositeOperation = "source-over"
                ctx!.clearRect(0, 0, canvas!.width, canvas!.height)

                if (stamps.length > 0 && isBackLoaded) {
                    mctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
                    mctx!.clearRect(0, 0, width, height)
                    mctx!.fillStyle = "#000"

                    for (const s of stamps) {
                        const k = 1 - (now - s.t) / STAMP_LIFE_MS
                        const scale = k < 0.75 ? k / 0.75 : 1
                        if (scale <= 0) continue
                        for (const l of s.lobes) {
                            mctx!.beginPath()
                            mctx!.arc(
                                s.x + l.dx * scale,
                                s.y + l.dy * scale,
                                l.r * Math.pow(scale, 0.8),
                                0,
                                Math.PI * 2
                            )
                            mctx!.fill()
                        }
                    }

                    bctx!.setTransform(1, 0, 0, 1, 0, 0)
                    bctx!.globalCompositeOperation = "source-over"
                    bctx!.clearRect(0, 0, buf.width, buf.height)
                    bctx!.drawImage(mask, 0, 0)
                    bctx!.globalCompositeOperation = "source-in"
                    drawSplitBack(bctx!, buf.width, buf.height)
                    ctx!.globalCompositeOperation = "source-over"
                    ctx!.drawImage(buf, 0, 0)
                }

                needsRender = stamps.length > 0
            }

            if (
                (isVisible && shouldAutoPlay && !reducedMotion) ||
                stamps.length > 0 ||
                needsRender
            ) {
                rafId = requestAnimationFrame(renderFrame)
            }
        }

        function scheduleFrame() {
            if (!rafId) {
                prevNow = performance.now()
                rafId = requestAnimationFrame(renderFrame)
            }
        }

        resize()

        let ro: ResizeObserver | null = null
        if (typeof ResizeObserver !== "undefined") {
            ro = new ResizeObserver(resize)
            ro.observe(panel)
        }
        window.addEventListener("resize", resize)

        let io: IntersectionObserver | null = null
        if (typeof IntersectionObserver !== "undefined") {
            io = new IntersectionObserver(
                (entries) => {
                    const entry = entries[0]
                    const nextVis = Boolean(entry && entry.isIntersecting)
                    if (nextVis !== isVisible) {
                        isVisible = nextVis
                        if (!isVisible) {
                            last = null
                            hideCursor()
                        } else {
                            scheduleFrame()
                        }
                    }
                },
                { threshold: 0.01 }
            )
            io.observe(panel)
        }

        return () => {
            if (rafId) cancelAnimationFrame(rafId)
            ro?.disconnect()
            io?.disconnect()
            window.removeEventListener("resize", resize)
            window.removeEventListener("pointermove", onPointerMove)
            window.removeEventListener("pointerdown", onPointerDown)
            document.removeEventListener("pointerleave", onPointerLeave)
            window.removeEventListener("pointerup", onPointerUpOrCancel)
            window.removeEventListener("pointercancel", onPointerUpOrCancel)
            window.removeEventListener("scroll", onScrollCheck)
            window.removeEventListener("touchstart", onTouchStart)
            window.removeEventListener("touchmove", onTouchMove)
            window.removeEventListener("touchend", onTouchEnd)
            window.removeEventListener("touchcancel", onTouchEnd)
            motionMQ.removeEventListener?.("change", onMotionMQChange)
        }
    }, [panelRef])

    return (
        <>
            <div className="cyra-hero-brush-stage" aria-hidden="true">
                <canvas ref={canvasRef} />
            </div>
            <div
                ref={cursorRef}
                className="cyra-hero-brush-cursor"
                aria-hidden="true"
            />
        </>
    )
}

function DigitalWhereabouts({ email }: { email: string }) {
    const emailHref = `mailto:${email}`
    return (
        <div className="cyra-card2-inner">
            <section
                aria-label="Disciplines and committees"
                className="cyra-disc-section"
            >
                <div className="cyra-disc-grid">
                    {DISCIPLINES.map((item) => (
                        <article key={item.index} className="cyra-disc-col">
                            <div className="cyra-disc-head">
                                <span className="cyra-disc-index cyra-font-mono cyra-tabular-nums">
                                    {item.index}
                                </span>
                                <h2 className="cyra-disc-title cyra-font-display">
                                    {item.title}
                                </h2>
                            </div>
                            <p className="cyra-disc-desc">{item.description}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section
                aria-label="Contact information"
                className="cyra-contact-section"
            >
                <div className="cyra-contact-top">
                    <h2 className="cyra-contact-heading cyra-font-display">
                        {CONTACT_INFO.heading}
                    </h2>
                </div>

                <div className="cyra-contact-links-wrap">
                    <a
                        href={emailHref}
                        className="cyra-contact-email cyra-font-mono"
                        aria-label={`Email Cyra at ${email}`}
                    >
                        <svg
                            className="cyra-contact-mail-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <rect width="20" height="16" x="2" y="4" rx="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <span className="cyra-highlight-marker cyra-contact-email-label">
                            {email}
                        </span>
                        <svg
                            className="cyra-contact-arrow"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M7 7h10v10" />
                            <path d="M7 17 17 7" />
                        </svg>
                    </a>

                    <nav
                        aria-label="Social profiles"
                        className="cyra-contact-socials"
                    >
                        <a
                            className="cyra-c2-social-link"
                            href={CONTACT_INFO.socials[0].href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                        >
                            <svg viewBox="0 0 36 36" aria-hidden="true">
                                <defs>
                                    <mask id="cyra-c2-mask-fb">
                                        <rect width="36" height="36" fill="white" />
                                        <path
                                            d="M21.8 18.9l.5-3.4h-3.3v-2.2c0-.9.5-1.9 2-1.9h1.5V8.5s-1.4-.2-2.7-.2c-2.8 0-4.6 1.7-4.6 4.7v2.5h-3.1v3.4h3.1V28h3.8v-9.1h2.8z"
                                            fill="black"
                                        />
                                    </mask>
                                </defs>
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="18"
                                    fill="currentColor"
                                    mask="url(#cyra-c2-mask-fb)"
                                />
                            </svg>
                        </a>

                        <a
                            className="cyra-c2-social-link"
                            href={CONTACT_INFO.socials[1].href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <svg viewBox="0 0 36 36" aria-hidden="true">
                                <defs>
                                    <mask id="cyra-c2-mask-ig">
                                        <rect width="36" height="36" fill="white" />
                                        <rect
                                            x="9.5"
                                            y="9.5"
                                            width="17"
                                            height="17"
                                            rx="4.8"
                                            fill="none"
                                            stroke="black"
                                            strokeWidth="2.1"
                                        />
                                        <circle
                                            cx="18"
                                            cy="18"
                                            r="3.9"
                                            fill="none"
                                            stroke="black"
                                            strokeWidth="2.1"
                                        />
                                        <circle
                                            cx="22.7"
                                            cy="13.3"
                                            r="1.2"
                                            fill="black"
                                        />
                                    </mask>
                                </defs>
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="18"
                                    fill="currentColor"
                                    mask="url(#cyra-c2-mask-ig)"
                                />
                            </svg>
                        </a>

                        <a
                            className="cyra-c2-social-link"
                            href={CONTACT_INFO.socials[2].href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok"
                        >
                            <svg viewBox="0 0 36 36" aria-hidden="true">
                                <defs>
                                    <mask id="cyra-c2-mask-tt">
                                        <rect width="36" height="36" fill="white" />
                                        <path
                                            d="M21.4 9.2c.4 2.1 1.8 3.6 4 3.9v2.8c-1.4-.1-2.8-.6-4-1.4v6.3c0 3.2-2.6 5.8-5.8 5.8s-5.8-2.6-5.8-5.8c0-3.1 2.5-5.7 5.6-5.8v2.9c-1.5.1-2.7 1.3-2.7 2.9 0 1.6 1.3 2.9 2.9 2.9s2.9-1.3 2.9-2.9V9.2h2.9z"
                                            fill="black"
                                        />
                                    </mask>
                                </defs>
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="18"
                                    fill="currentColor"
                                    mask="url(#cyra-c2-mask-tt)"
                                />
                            </svg>
                        </a>

                        <a
                            className="cyra-c2-social-link"
                            href={CONTACT_INFO.socials[3].href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube"
                        >
                            <svg viewBox="0 0 36 36" aria-hidden="true">
                                <defs>
                                    <mask id="cyra-c2-mask-yt">
                                        <rect width="36" height="36" fill="white" />
                                        <rect
                                            x="8.8"
                                            y="11.6"
                                            width="18.4"
                                            height="12.8"
                                            rx="4"
                                            fill="black"
                                        />
                                        <path
                                            d="M16 14.9l5.5 3.1-5.5 3.1v-6.2z"
                                            fill="white"
                                        />
                                    </mask>
                                </defs>
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="18"
                                    fill="currentColor"
                                    mask="url(#cyra-c2-mask-yt)"
                                />
                            </svg>
                        </a>

                        <a
                            className="cyra-c2-social-link"
                            href={CONTACT_INFO.socials[4].href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <svg viewBox="0 0 36 36" aria-hidden="true">
                                <defs>
                                    <mask id="cyra-c2-mask-li">
                                        <rect width="36" height="36" fill="white" />
                                        <circle
                                            cx="12.5"
                                            cy="12.3"
                                            r="1.75"
                                            fill="black"
                                        />
                                        <rect
                                            x="11"
                                            y="15.4"
                                            width="3"
                                            height="9.6"
                                            fill="black"
                                        />
                                        <path
                                            d="M16.6 15.4h2.9v1.3c.6-.9 1.7-1.6 3.2-1.6 2.7 0 4 1.7 4 4.5V25h-3v-4.9c0-1.4-.5-2.3-1.9-2.3-1.3 0-2.2.9-2.2 2.4V25h-3v-9.6z"
                                            fill="black"
                                        />
                                    </mask>
                                </defs>
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="18"
                                    fill="currentColor"
                                    mask="url(#cyra-c2-mask-li)"
                                />
                            </svg>
                        </a>
                    </nav>
                </div>
            </section>
        </div>
    )
}

function ExperienceTimeline({
    yearAnchorRefs,
    yearLabelAnchorRefs,
}: {
    yearAnchorRefs: React.MutableRefObject<Record<string, HTMLDivElement | null>>
    yearLabelAnchorRefs: React.MutableRefObject<
        Record<string, HTMLSpanElement | null>
    >
}) {
    const bgFrameRef = useRef<HTMLDivElement>(null)
    const contentFrameRef = useRef<HTMLDivElement>(null)
    const bgWrapRef = useRef<HTMLDivElement>(null)
    const trackWrapRef = useRef<HTMLDivElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const spacerRef = useRef<HTMLDivElement>(null)
    const itemRefs = useRef<(HTMLDivElement | null)[]>([])
    const yearLabelRefs = useRef<(HTMLSpanElement | null)[]>([])
    const lineSegRefs = useRef<(HTMLSpanElement | null)[]>([])

    useEffect(() => {
        if (typeof window === "undefined") return
        const frame = bgFrameRef.current
        if (!frame) return

        const updateMaskMetrics = () => {
            const wFrame = frame.getBoundingClientRect().width
            if (wFrame <= 0) return
            const topOffsetPx = -wFrame * (154 / 4900)
            const fillStartPx = wFrame * (4166 / 4900) - 2
            const topVal = `${topOffsetPx.toFixed(2)}px`
            const fillVal = `${fillStartPx.toFixed(2)}px`
            frame.style.setProperty("--exp-mask-y", topVal)
            frame.style.setProperty("--exp-mask-fill-y", fillVal)
            if (contentFrameRef.current) {
                contentFrameRef.current.style.setProperty("--exp-mask-y", topVal)
                contentFrameRef.current.style.setProperty(
                    "--exp-mask-fill-y",
                    fillVal
                )
            }
            if (trackRef.current && spacerRef.current) {
                const trackH = trackRef.current.offsetHeight
                if (trackH > 0) {
                    spacerRef.current.style.height = `${Math.ceil(trackH)}px`
                }
            }
        }

        updateMaskMetrics()
        let ro: ResizeObserver | null = null
        if (typeof ResizeObserver !== "undefined") {
            ro = new ResizeObserver(updateMaskMetrics)
            ro.observe(frame)
            if (trackRef.current) ro.observe(trackRef.current)
        }
        window.addEventListener("resize", updateMaskMetrics, { passive: true })
        return () => {
            ro?.disconnect()
            window.removeEventListener("resize", updateMaskMetrics)
        }
    }, [])

    useEffect(() => {
        if (typeof window === "undefined") return
        let rafId = 0
        const itemCurrent: number[] = []
        const yearCurrent: number[] = []
        let initialized = false

        const portraitQuery = window.matchMedia("(orientation: portrait)")
        const reducedMotionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        )

        const tick = () => {
            rafId = 0
            const vh = window.visualViewport?.height ?? window.innerHeight
            const isPortrait = portraitQuery.matches
            const reduced = reducedMotionQuery.matches

            const centerY = isPortrait ? vh * 0.7 : vh * 0.5
            const falloff = Math.max(
                isPortrait ? 130 : 180,
                isPortrait ? vh * 0.25 : vh * 0.42
            )
            const topFadeStart = isPortrait ? vh * 0.42 : vh * 0.04
            const topFadeEnd = isPortrait ? vh * 0.54 : vh * 0.16
            const bottomFadeStart = vh * 0.89
            const bottomFadeEnd = vh * 1.02

            const bgFrameTop = bgFrameRef.current
                ? bgFrameRef.current.getBoundingClientRect().top
                : 0
            const spacerTop = spacerRef.current
                ? spacerRef.current.getBoundingClientRect().top
                : bgFrameTop

            const itemTargets = itemRefs.current.map((el) => {
                if (!el) return { focus: 0, edgeAlpha: 1 }
                const rect = el.getBoundingClientRect()
                const mid = rect.top + rect.height * 0.5
                const focus = smoothstep(
                    1 - Math.abs(mid - centerY) / falloff
                )

                let edgeAlpha = 1
                if (mid < topFadeEnd) {
                    edgeAlpha = smoothstep(
                        (mid - topFadeStart) /
                            Math.max(1, topFadeEnd - topFadeStart)
                    )
                } else if (mid > bottomFadeStart) {
                    edgeAlpha = smoothstep(
                        (bottomFadeEnd - mid) /
                            Math.max(1, bottomFadeEnd - bottomFadeStart)
                    )
                }
                return { focus, edgeAlpha }
            })

            const yearTargets = yearLabelRefs.current.map((el) => {
                if (!el) return { focus: 0, edgeAlpha: 1 }
                const rect = el.getBoundingClientRect()
                const mid = rect.top + rect.height * 0.5
                const focus = smoothstep(
                    1 - Math.abs(mid - centerY) / (falloff * 1.05)
                )

                let edgeAlpha = 1
                if (mid < topFadeEnd) {
                    edgeAlpha = smoothstep(
                        (mid - topFadeStart) /
                            Math.max(1, topFadeEnd - topFadeStart)
                    )
                }
                return { focus, edgeAlpha }
            })

            const lineRects = lineSegRefs.current.map((el) => {
                if (!el) return null
                const rect = el.getBoundingClientRect()
                return {
                    top: rect.top,
                    bottom: rect.bottom,
                    height: Math.max(1, rect.height),
                }
            })

            let needsMore = false
            const damp = reduced ? 1 : 0.22

            if (bgWrapRef.current) {
                bgWrapRef.current.style.transform = `translate3d(0, ${(-bgFrameTop).toFixed(2)}px, 0)`
            }
            if (trackWrapRef.current) {
                const offsetY = spacerTop - bgFrameTop
                trackWrapRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`
            }

            itemRefs.current.forEach((el, i) => {
                if (!el) return
                if (reduced) {
                    el.style.transform = "none"
                    el.style.opacity = "1"
                    return
                }
                const target = itemTargets[i].focus
                const prev =
                    initialized && itemCurrent[i] !== undefined
                        ? itemCurrent[i]
                        : target
                const next = prev + (target - prev) * damp
                if (Math.abs(target - next) > 0.002) needsMore = true
                itemCurrent[i] =
                    Math.abs(target - next) <= 0.002 ? target : next

                const scale = 0.93 + itemCurrent[i] * 0.2
                const shiftX = itemCurrent[i] * (isPortrait ? 4 : 8)
                const opacity =
                    (0.58 + itemCurrent[i] * 0.42) * itemTargets[i].edgeAlpha

                el.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`
                el.style.opacity = opacity.toFixed(3)
            })

            yearLabelRefs.current.forEach((el, i) => {
                if (!el) return
                if (reduced) {
                    el.style.transform = "none"
                    el.style.opacity = "1"
                    return
                }
                const target = yearTargets[i].focus
                const prev =
                    initialized && yearCurrent[i] !== undefined
                        ? yearCurrent[i]
                        : target
                const next = prev + (target - prev) * damp
                if (Math.abs(target - next) > 0.002) needsMore = true
                yearCurrent[i] =
                    Math.abs(target - next) <= 0.002 ? target : next

                const scale = 0.9 + yearCurrent[i] * 0.38
                const opacity =
                    (0.76 + yearCurrent[i] * 0.24) * yearTargets[i].edgeAlpha

                el.style.transform = `translateZ(0) scale(${scale.toFixed(4)})`
                el.style.opacity = opacity.toFixed(3)
            })

            lineSegRefs.current.forEach((el, i) => {
                if (!el) return
                const r = lineRects[i]
                if (!r) return
                if (r.bottom <= topFadeStart) {
                    el.style.opacity = "0"
                } else if (r.top >= topFadeEnd) {
                    el.style.opacity = "1"
                    el.style.background = "#ffffff"
                } else {
                    const pStart = (
                        ((topFadeStart - r.top) / r.height) *
                        100
                    ).toFixed(1)
                    const pEnd = (
                        ((topFadeEnd - r.top) / r.height) *
                        100
                    ).toFixed(1)
                    el.style.opacity = "1"
                    el.style.background = `linear-gradient(to bottom, rgba(255, 255, 255, 0) ${pStart}%, rgba(255, 255, 255, 1) ${pEnd}%)`
                }
            })

            initialized = true
            if (needsMore) {
                rafId = window.requestAnimationFrame(tick)
            }
        }

        const syncStickyPositionNow = () => {
            const bgFrameTop = bgFrameRef.current
                ? bgFrameRef.current.getBoundingClientRect().top
                : 0
            const spacerTop = spacerRef.current
                ? spacerRef.current.getBoundingClientRect().top
                : bgFrameTop
            if (bgWrapRef.current) {
                bgWrapRef.current.style.transform = `translate3d(0, ${(-bgFrameTop).toFixed(2)}px, 0)`
            }
            if (trackWrapRef.current) {
                const offsetY = spacerTop - bgFrameTop
                trackWrapRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`
            }
        }

        const schedule = () => {
            syncStickyPositionNow()
            if (!rafId) {
                rafId = window.requestAnimationFrame(tick)
            }
        }

        tick()
        window.addEventListener("scroll", schedule, { passive: true })
        document.addEventListener("scroll", schedule, {
            capture: true,
            passive: true,
        })
        window.addEventListener("resize", schedule, { passive: true })
        window.visualViewport?.addEventListener("resize", schedule, {
            passive: true,
        })
        portraitQuery.addEventListener("change", schedule)
        return () => {
            if (rafId) window.cancelAnimationFrame(rafId)
            window.removeEventListener("scroll", schedule)
            document.removeEventListener("scroll", schedule, { capture: true })
            window.removeEventListener("resize", schedule)
            window.visualViewport?.removeEventListener("resize", schedule)
            portraitQuery.removeEventListener("change", schedule)
        }
    }, [])

    let itemIdxCounter = 0
    let lineIdxCounter = 0

    return (
        <div className="cyra-exp-section">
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
                                    <img
                                        src={NEXT_CARD_MEDIA.src}
                                        alt=""
                                        loading="lazy"
                                        draggable={false}
                                        referrerPolicy="no-referrer"
                                        className="cyra-next-bg"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="cyra-exp-bg-scrim" />
                    </div>
                </div>
                <CardStickers items={CARD3_STICKERS} />
            </div>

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
                                <div
                                    ref={trackWrapRef}
                                    className="cyra-exp-track-wrap"
                                >
                                    <div
                                        ref={trackRef}
                                        className="cyra-exp-track"
                                    >
                        <div className="cyra-tl-cap-row" aria-hidden="true">
                            <div className="cyra-tl-rail">
                                <span
                                    ref={(node) => {
                                        lineSegRefs.current[lineIdxCounter++] =
                                            node
                                    }}
                                    className="cyra-tl-line cyra-tl-line-cap"
                                />
                            </div>
                            <div />
                        </div>

                        {EXPERIENCE_TIMELINE.map((group, groupIdx) => (
                            <div
                                key={group.year}
                                id={group.id}
                                ref={(node) => {
                                    yearAnchorRefs.current[group.year] = node
                                }}
                                className="cyra-tl-group-rows"
                            >
                                {group.entries.map((entry, entryIdx) => {
                                    const iIdx = itemIdxCounter++
                                    const isYearRow =
                                        entryIdx === group.alignIndex

                                    return (
                                        <div
                                            key={`${group.year}-${entry.title}`}
                                            className="cyra-tl-row"
                                        >
                                            <div
                                                className="cyra-tl-rail"
                                                aria-hidden="true"
                                            >
                                                {isYearRow ? (
                                                    <>
                                                        <span
                                                            ref={(node) => {
                                                                lineSegRefs.current[
                                                                    lineIdxCounter++
                                                                ] = node
                                                            }}
                                                            className="cyra-tl-line"
                                                        />
                                                        <span
                                                            ref={(node) => {
                                                                yearLabelRefs.current[
                                                                    groupIdx
                                                                ] = node
                                                                yearLabelAnchorRefs.current[
                                                                    group.year
                                                                ] = node
                                                            }}
                                                            className="cyra-tl-year cyra-font-display cyra-tabular-nums"
                                                            style={{
                                                                fontWeight: 700,
                                                            }}
                                                        >
                                                            {group.year}
                                                        </span>
                                                        <span
                                                            ref={(node) => {
                                                                lineSegRefs.current[
                                                                    lineIdxCounter++
                                                                ] = node
                                                            }}
                                                            className="cyra-tl-line"
                                                        />
                                                    </>
                                                ) : (
                                                    <span
                                                        ref={(node) => {
                                                            lineSegRefs.current[
                                                                lineIdxCounter++
                                                            ] = node
                                                        }}
                                                        className="cyra-tl-line"
                                                    />
                                                )}
                                            </div>

                                            <div className="cyra-tl-entry-cell">
                                                <div
                                                    ref={(node) => {
                                                        itemRefs.current[iIdx] =
                                                            node
                                                    }}
                                                    className="cyra-tl-entry"
                                                >
                                                    <h3
                                                        className="cyra-tl-title cyra-font-display"
                                                        style={{
                                                            fontWeight: 700,
                                                        }}
                                                    >
                                                        {entry.title}
                                                    </h3>
                                                    <p className="cyra-tl-role cyra-font-sans">
                                                        {entry.role}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        ))}

                        <div className="cyra-tl-tail-row" aria-hidden="true">
                            <div className="cyra-tl-rail">
                                <span
                                    ref={(node) => {
                                        lineSegRefs.current[lineIdxCounter++] =
                                            node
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

            <div
                ref={spacerRef}
                className="cyra-exp-scroll-spacer"
                aria-hidden="true"
            />
        </div>
    )
}

function AchievementsPaper() {
    const stageRef = useRef<HTMLDivElement>(null)
    const paperRef = useRef<HTMLElement>(null)

    useEffect(() => {
        if (typeof window === "undefined") return
        let rafId = 0
        let currentProgress = 0
        let initialized = false

        const portraitQuery = window.matchMedia("(orientation: portrait)")
        const reducedMotionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        )

        const tick = () => {
            rafId = 0
            const stageEl = stageRef.current
            const paperEl = paperRef.current
            if (!stageEl || !paperEl) return

            if (reducedMotionQuery.matches) {
                paperEl.style.transform = "rotate(-2.4deg)"
                paperEl.style.opacity = "1"
                return
            }

            const vh = window.visualViewport?.height ?? window.innerHeight
            const isPortrait = portraitQuery.matches
            const restTop = isPortrait ? vh * 0.4 : 0
            const rect = stageEl.getBoundingClientRect()

            const span = Math.max(180, vh - restTop)
            const raw = clamp01((vh - rect.top) / (span * 0.85))
            const target = easeOutCubic(raw)

            if (!initialized) {
                currentProgress = target
                initialized = true
            } else {
                currentProgress += (target - currentProgress) * 0.2
            }

            if (Math.abs(target - currentProgress) > 0.002) {
                rafId = window.requestAnimationFrame(tick)
            } else {
                currentProgress = target
            }

            const liftY = (1 - currentProgress) * (isPortrait ? 26 : 42)
            const tiltDeg = -6.2 + currentProgress * 3.8
            const scale = 0.96 + currentProgress * 0.04
            const opacity = 0.84 + currentProgress * 0.16

            paperEl.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0) rotate(${tiltDeg.toFixed(3)}deg) scale(${scale.toFixed(4)})`
            paperEl.style.opacity = opacity.toFixed(3)
        }

        const schedule = () => {
            if (!rafId) {
                rafId = window.requestAnimationFrame(tick)
            }
        }

        tick()
        window.addEventListener("scroll", schedule, { passive: true })
        window.addEventListener("resize", schedule, { passive: true })
        window.visualViewport?.addEventListener("resize", schedule, {
            passive: true,
        })
        portraitQuery.addEventListener("change", schedule)

        return () => {
            if (rafId) window.cancelAnimationFrame(rafId)
            window.removeEventListener("scroll", schedule)
            window.removeEventListener("resize", schedule)
            window.visualViewport?.removeEventListener("resize", schedule)
            portraitQuery.removeEventListener("change", schedule)
        }
    }, [])

    return (
        <div ref={stageRef} className="cyra-awards-stage">
            <article
                ref={paperRef}
                className="cyra-awards-paper"
                aria-label="Achievements"
            >
                <div className="cyra-paper-tex-clip" aria-hidden="true">
                    <div className="cyra-paper-tint" />
                </div>

                <CardStickers
                    items={CARD4_STICKERS}
                    className="cyra-sticker-layer--paper"
                />

                <div className="cyra-awards-content">
                    <header className="cyra-awards-header">
                        <p className="cyra-awards-kicker cyra-font-mono">
                            Selected Recognition
                        </p>
                        <h2
                            className="cyra-awards-heading cyra-font-display"
                            style={{ fontWeight: 700 }}
                        >
                            <span className="cyra-highlight-marker">
                                Achievements
                            </span>
                        </h2>
                    </header>

                    <ol className="cyra-awards-list">
                        {ACHIEVEMENTS.map((item) => (
                            <li key={item.index} className="cyra-awards-row">
                                <span
                                    className="cyra-awards-index cyra-font-mono cyra-tabular-nums"
                                    aria-hidden="true"
                                >
                                    {item.index}
                                </span>
                                <div className="cyra-awards-body">
                                    <p
                                        className="cyra-awards-title cyra-font-display"
                                        style={{ fontWeight: 700 }}
                                    >
                                        {item.title}
                                    </p>
                                    {item.detail ? (
                                        <p className="cyra-awards-detail cyra-font-sans">
                                            {item.detail}
                                        </p>
                                    ) : null}
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </article>
        </div>
    )
}

function normalizeSlotNode(slot: React.ReactNode): React.ReactNode {
    if (Array.isArray(slot)) {
        return slot.length > 0 ? slot[0] : null
    }
    return slot || null
}

function FramerNavHolder({ slot }: { slot?: React.ReactNode }) {
    const slotted = normalizeSlotNode(slot)
    return (
        <div
            className="cyra-top-pill-shell"
            data-framer-component-holder="floating-nav"
            aria-label="Floating navigation component holder for Framer"
        >
            <div className="cyra-framer-nav-wrap">
                {slotted ? (
                    <div className="cyra-framer-nav-slot-inner">{slotted}</div>
                ) : (
                    <div
                        className="cyra-framer-nav-holder"
                        role="region"
                        aria-label="Floating Nav Framer Slot"
                    >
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
                        <span className="cyra-framer-nav-label-full cyra-font-mono">
                            Floating Nav · Framer Holder
                        </span>
                        <span className="cyra-framer-nav-label-short cyra-font-mono">
                            Nav · Framer
                        </span>
                    </div>
                )}
            </div>
        </div>
    )
}

function FramerFooterHolder({
    sectionRef,
    slot,
}: {
    sectionRef: React.MutableRefObject<HTMLElement | null>
    slot?: React.ReactNode
}) {
    const slotted = normalizeSlotNode(slot)
    return (
        <section
            ref={(node) => {
                sectionRef.current = node
            }}
            id="footer-section"
            data-framer-component-holder="footer"
            className={`cyra-framer-footer-holder${slotted ? "" : " cyra-framer-footer-holder--empty"}`}
            aria-label="Footer component holder for Framer"
        >
            {slotted ? (
                <div className="cyra-framer-footer-slot-inner">{slotted}</div>
            ) : (
                <div className="cyra-framer-footer-frame">
                    <span
                        className="cyra-framer-corner cyra-framer-corner--tl"
                        aria-hidden="true"
                    />
                    <span
                        className="cyra-framer-corner cyra-framer-corner--tr"
                        aria-hidden="true"
                    />
                    <span
                        className="cyra-framer-corner cyra-framer-corner--bl"
                        aria-hidden="true"
                    />
                    <span
                        className="cyra-framer-corner cyra-framer-corner--br"
                        aria-hidden="true"
                    />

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
                        <p className="cyra-framer-footer-kicker cyra-font-mono">
                            Framer Component Holder
                        </p>
                        <h2
                            className="cyra-framer-footer-title cyra-font-display"
                            style={{ fontWeight: 700 }}
                        >
                            Footer Slot
                        </h2>
                        <p className="cyra-framer-footer-note cyra-font-mono">
                            Insert Framer Footer component instance here
                        </p>
                    </div>
                </div>
            )}
        </section>
    )
}

export interface CyraInProfileProps {
    heroTitle?: string
    email?: string
    navSlot?: React.ReactNode
    footerSlot?: React.ReactNode
    style?: React.CSSProperties
}

/**
 * CYRA — In Profile
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function CyraInProfile({
    heroTitle = "In Profile",
    email = CONTACT_INFO.email,
    navSlot,
    footerSlot,
    style,
}: CyraInProfileProps) {
    const [activeSection, setActiveSection] = useState<ActiveSection>("about")
    const [baseCardTop, setBaseCardTop] = useState<number>(0)
    const [tabOverlap, setTabOverlap] = useState<number>(0)

    const heroPanelRef = useRef<HTMLElement>(null)
    const contactAnchorRef = useRef<HTMLDivElement>(null)
    const timelineAnchorRef = useRef<HTMLDivElement>(null)
    const awardsAnchorRef = useRef<HTMLDivElement>(null)

    const footerRef = useRef<HTMLElement | null>(null)
    const yearAnchorRefs = useRef<Record<string, HTMLDivElement | null>>({})
    const yearLabelAnchorRefs = useRef<Record<string, HTMLSpanElement | null>>(
        {}
    )

    const overlayNavRef = useRef<HTMLElement>(null)
    const activeSectionRef = useRef<ActiveSection>("about")
    activeSectionRef.current = activeSection
    const manualLockRef = useRef<{
        section: ActiveSection
        until: number
    } | null>(null)

    useEffect(() => {
        if (typeof window === "undefined") return
        const portraitQuery = window.matchMedia("(orientation: portrait)")

        const updateDeckOffset = () => {
            const w = window.visualViewport?.width ?? window.innerWidth
            const h = window.visualViewport?.height ?? window.innerHeight
            if (portraitQuery.matches) {
                setBaseCardTop(Math.round(h * 0.4))
                setTabOverlap(Math.round(w * (271 / 3398) + h * 0.031))
            } else {
                setBaseCardTop(0)
                setTabOverlap(0)
            }
        }

        updateDeckOffset()
        window.addEventListener("resize", updateDeckOffset, { passive: true })
        window.visualViewport?.addEventListener("resize", updateDeckOffset, {
            passive: true,
        })
        portraitQuery.addEventListener("change", updateDeckOffset)
        return () => {
            window.removeEventListener("resize", updateDeckOffset)
            window.visualViewport?.removeEventListener(
                "resize",
                updateDeckOffset
            )
            portraitQuery.removeEventListener("change", updateDeckOffset)
        }
    }, [])

    useEffect(() => {
        if (typeof window === "undefined") return
        let rafId = 0
        const portraitQuery = window.matchMedia("(orientation: portrait)")

        const updateScrollState = () => {
            rafId = 0
            const vh = window.visualViewport?.height ?? window.innerHeight
            const scrollY = window.scrollY
            const portrait = portraitQuery.matches

            const folderStickTop = baseCardTop - tabOverlap
            const contactTop = contactAnchorRef.current
                ? contactAnchorRef.current.getBoundingClientRect().top +
                  scrollY -
                  folderStickTop
                : vh * 0.92
            const timelineTop = timelineAnchorRef.current
                ? timelineAnchorRef.current.getBoundingClientRect().top +
                  scrollY -
                  folderStickTop
                : vh * 1.92
            const awardsTop = awardsAnchorRef.current
                ? awardsAnchorRef.current.getBoundingClientRect().top +
                  scrollY -
                  baseCardTop
                : vh * 4.5
            const footerTop = footerRef.current
                ? footerRef.current.getBoundingClientRect().top
                : vh * 10
            const navRect = overlayNavRef.current?.getBoundingClientRect()

            const yearCenters: Record<TimelineYear, number> = {
                "2026":
                    yearLabelAnchorRefs.current[
                        "2026"
                    ]?.getBoundingClientRect().top ?? vh * 10,
                "2025":
                    yearLabelAnchorRefs.current[
                        "2025"
                    ]?.getBoundingClientRect().top ?? vh * 10,
                "2024":
                    yearLabelAnchorRefs.current[
                        "2024"
                    ]?.getBoundingClientRect().top ?? vh * 10,
                "2023":
                    yearLabelAnchorRefs.current[
                        "2023"
                    ]?.getBoundingClientRect().top ?? vh * 10,
                "2022":
                    yearLabelAnchorRefs.current[
                        "2022"
                    ]?.getBoundingClientRect().top ?? vh * 10,
            }

            const footerCoversNav = navRect
                ? footerTop <= navRect.bottom
                : false
            const span = Math.max(240, vh - baseCardTop)
            const focalCenter = portrait ? vh * 0.7 : vh * 0.5
            let nextActive: ActiveSection = "about"

            if (scrollY >= awardsTop - span * 0.45) {
                nextActive = "awards"
            } else if (scrollY >= timelineTop - span * 0.45) {
                let closestYear: TimelineYear = "2026"
                let bestDist = Infinity
                TIMELINE_YEARS.forEach((yr) => {
                    const dist = Math.abs(yearCenters[yr] - focalCenter)
                    if (dist < bestDist) {
                        bestDist = dist
                        closestYear = yr
                    }
                })
                nextActive = `y${closestYear}` as ActiveSection
            } else if (scrollY >= contactTop - span * 0.45) {
                nextActive = "contact"
            }

            if (overlayNavRef.current) {
                overlayNavRef.current.style.pointerEvents = footerCoversNav
                    ? "none"
                    : "auto"
            }

            if (
                manualLockRef.current &&
                Date.now() < manualLockRef.current.until
            ) {
                return
            }
            manualLockRef.current = null

            if (nextActive !== activeSectionRef.current) {
                activeSectionRef.current = nextActive
                setActiveSection(nextActive)
            }
        }

        const onScroll = () => {
            if (!rafId) {
                rafId = window.requestAnimationFrame(updateScrollState)
            }
        }

        const clearManualLock = () => {
            manualLockRef.current = null
        }

        updateScrollState()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll, { passive: true })
        window.addEventListener("wheel", clearManualLock, { passive: true })
        window.addEventListener("touchstart", clearManualLock, {
            passive: true,
        })
        window.addEventListener("scrollend", clearManualLock, { passive: true })
        window.visualViewport?.addEventListener("resize", onScroll, {
            passive: true,
        })
        portraitQuery.addEventListener("change", onScroll)

        return () => {
            if (rafId) window.cancelAnimationFrame(rafId)
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onScroll)
            window.removeEventListener("wheel", clearManualLock)
            window.removeEventListener("touchstart", clearManualLock)
            window.removeEventListener("scrollend", clearManualLock)
            window.visualViewport?.removeEventListener("resize", onScroll)
            portraitQuery.removeEventListener("change", onScroll)
        }
    }, [baseCardTop, tabOverlap])

    const scrollToAnchor = useCallback(
        (ref: React.RefObject<HTMLDivElement | null>, topOffset = 0) => {
            if (typeof window === "undefined" || !ref.current) return
            const targetY = Math.max(
                0,
                ref.current.getBoundingClientRect().top +
                    window.scrollY -
                    topOffset
            )
            window.scrollTo({ top: targetY, behavior: "smooth" })
        },
        []
    )

    const scrollToYear = useCallback((year: TimelineYear) => {
        if (typeof window === "undefined") return
        const labelEl = yearLabelAnchorRefs.current[year]
        const groupEl = yearAnchorRefs.current[year]
        const targetEl = labelEl ?? groupEl
        if (!targetEl) return

        const vh = window.visualViewport?.height ?? window.innerHeight
        const portrait = window.matchMedia("(orientation: portrait)").matches
        const focalCenter = portrait ? vh * 0.7 : vh * 0.5
        const rect = targetEl.getBoundingClientRect()
        const targetY = Math.max(
            0,
            rect.top + rect.height * 0.5 + window.scrollY - focalCenter
        )
        window.scrollTo({ top: targetY, behavior: "smooth" })
    }, [])

    const selectSection = useCallback(
        (section: ActiveSection, action: () => void) => {
            manualLockRef.current = { section, until: Date.now() + 900 }
            activeSectionRef.current = section
            setActiveSection(section)
            action()
        },
        []
    )

    const navItems: {
        id: ActiveSection
        label: string
        isYear?: boolean
        hoverKind: NavHoverKind
        onClick: () => void
    }[] = [
        {
            id: "about",
            label: "About",
            hoverKind: "about",
            onClick: () =>
                selectSection("about", () => {
                    if (typeof window !== "undefined") {
                        window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                }),
        },
        {
            id: "contact",
            label: "Contact",
            hoverKind: "contact",
            onClick: () =>
                selectSection("contact", () =>
                    scrollToAnchor(contactAnchorRef, baseCardTop - tabOverlap)
                ),
        },
        {
            id: "y2026",
            label: "2026",
            isYear: true,
            hoverKind: "year",
            onClick: () => selectSection("y2026", () => scrollToYear("2026")),
        },
        {
            id: "y2025",
            label: "2025",
            isYear: true,
            hoverKind: "year",
            onClick: () => selectSection("y2025", () => scrollToYear("2025")),
        },
        {
            id: "y2024",
            label: "2024",
            isYear: true,
            hoverKind: "year",
            onClick: () => selectSection("y2024", () => scrollToYear("2024")),
        },
        {
            id: "y2023",
            label: "2023",
            isYear: true,
            hoverKind: "year",
            onClick: () => selectSection("y2023", () => scrollToYear("2023")),
        },
        {
            id: "y2022",
            label: "2022",
            isYear: true,
            hoverKind: "year",
            onClick: () => selectSection("y2022", () => scrollToYear("2022")),
        },
        {
            id: "awards",
            label: "Achievements",
            hoverKind: "achievements",
            onClick: () =>
                selectSection("awards", () =>
                    scrollToAnchor(awardsAnchorRef, baseCardTop)
                ),
        },
    ]

    return (
        <div className="cyra-root" style={style}>
            <style>{CYRA_CSS}</style>

            <FramerNavHolder slot={navSlot} />

            <header
                className="cyra-hero-overlay-shell"
                aria-label="Profile header and navigation"
            >
                <div className="cyra-hero-inner-pad">
                    <h1 className="cyra-overlay-heading">{heroTitle}</h1>
                    <nav
                        ref={overlayNavRef}
                        aria-label="Profile sections"
                        className="cyra-index-nav cyra-overlay-nav"
                    >
                        {navItems.map((item) => {
                            const isActive = activeSection === item.id
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={item.onClick}
                                    aria-current={isActive ? "true" : undefined}
                                    className={`cyra-nav-btn cyra-nav-btn--${item.hoverKind} ${
                                        item.isYear ? "cyra-tabular-nums" : ""
                                    } ${isActive ? "is-active" : ""}`}
                                >
                                    <span className="cyra-nav-btn-inner">
                                        <span className="cyra-nav-btn-text">
                                            {item.label}
                                        </span>
                                    </span>
                                </button>
                            )
                        })}
                    </nav>
                </div>
            </header>

            <main className="cyra-main">
                <aside
                    ref={heroPanelRef}
                    aria-label="In Profile hero portrait"
                    className="cyra-hero-panel"
                >
                    <img
                        src={HERO_MEDIA.src}
                        alt={HERO_MEDIA.alt}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        className="cyra-hero-half-img"
                    />
                    <HeroBrushOverlay panelRef={heroPanelRef} />
                    <div className="cyra-hero-scrim" aria-hidden="true" />
                </aside>

                <div className="cyra-deck-col">
                    <div
                        id="profile-hero"
                        className="cyra-anchor-zero"
                        aria-hidden="true"
                    />

                    <StickyCard
                        zIndexClass="cyra-z-card1"
                        targetTop={baseCardTop}
                        ariaLabel="About"
                        className="cyra-card1-size"
                    >
                        <div className="cyra-intro-pad">
                            <CardStickers items={CARD1_STICKERS} />
                            <div className="cyra-intro-shift">
                                <h2 className="cyra-statement-heading">
                                    {HERO_ABOUT.heading}
                                </h2>
                                <p className="cyra-statement-body cyra-about-lead">
                                    {HERO_ABOUT.paragraph1}
                                </p>
                                <p className="cyra-statement-body cyra-about-p2">
                                    {HERO_ABOUT.paragraph2Before}
                                    <mark className="cyra-highlight-marker cyra-about-mark">
                                        {HERO_ABOUT.paragraph2Highlight}
                                    </mark>
                                    {HERO_ABOUT.paragraph2After}
                                </p>
                            </div>
                        </div>
                    </StickyCard>

                    <div
                        ref={contactAnchorRef}
                        id="contact-section"
                        className="cyra-anchor-zero"
                        aria-hidden="true"
                    />

                    <StickyCard
                        zIndexClass="cyra-z-card2"
                        targetTop={baseCardTop - tabOverlap}
                        ariaLabel="Disciplines and Contact"
                        className="cyra-card2-size"
                    >
                        <FolderCardSurface
                            maskUrl={CARD_SHAPE_MASKS.card1}
                            outlineUrl={CARD_SHAPE_OUTLINES.card1}
                            color="#102638"
                            variant="card2"
                        />
                        <CardStickers items={CARD2_STICKERS} />
                        <DigitalWhereabouts email={email} />
                    </StickyCard>

                    <div
                        ref={timelineAnchorRef}
                        id="timeline-section"
                        className="cyra-anchor-zero"
                        aria-hidden="true"
                    />

                    <StickyCard
                        zIndexClass="cyra-z-card3"
                        targetTop={baseCardTop - tabOverlap}
                        ariaLabel="Experiences and Education Timeline"
                        className="cyra-card3-tl"
                    >
                        <ExperienceTimeline
                            yearAnchorRefs={yearAnchorRefs}
                            yearLabelAnchorRefs={yearLabelAnchorRefs}
                        />
                    </StickyCard>

                    <div
                        ref={awardsAnchorRef}
                        id="awards-section"
                        className="cyra-anchor-zero"
                        aria-hidden="true"
                    />

                    <StickyCard
                        zIndexClass="cyra-z-card4"
                        targetTop={baseCardTop}
                        ariaLabel="Achievements"
                        className="cyra-card4-size"
                    >
                        <AchievementsPaper />
                    </StickyCard>

                    <div
                        className="cyra-footer-scroll-spacer"
                        aria-hidden="true"
                    />
                </div>
            </main>

            <FramerFooterHolder sectionRef={footerRef} slot={footerSlot} />
        </div>
    )
}

addPropertyControls(CyraInProfile, {
    heroTitle: {
        type: ControlType.String,
        title: "Hero Title",
        defaultValue: "In Profile",
    },
    email: {
        type: ControlType.String,
        title: "Email",
        defaultValue: CONTACT_INFO.email,
    },
    navSlot: {
        type: ControlType.ComponentInstance,
        title: "Nav Holder",
    },
    footerSlot: {
        type: ControlType.ComponentInstance,
        title: "Footer Holder",
    },
})
