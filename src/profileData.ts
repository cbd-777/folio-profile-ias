import heroBgFallback from './assets/images/hero_bg.png';
import card3BgFallback from './assets/images/card3_bg.png';

export interface ProfileAsset {
  src: string;
  fallbackSrc: string;
  alt: string;
  objectPosition: string;
  caption: string;
}

export interface DisciplineItem {
  index: string;
  title: string;
  description: string;
}

export interface ContactSocialLink {
  label: string;
  href: string;
}

export interface TimelineEntry {
  title: string;
  role: string;
}

export interface TimelineYearGroup {
  year: string;
  id: string;
  alignIndex: number;
  entries: TimelineEntry[];
}

export const HERO_MEDIA: ProfileAsset = {
  src: 'https://static.wixstatic.com/media/08c165_1c5d942bbbee458d91f094d79ca00737~mv2.png',
  fallbackSrc: heroBgFallback,
  alt: 'Close-up pink-tinted portrait of Cyra with closed eyes framed by hands',
  objectPosition: 'object-center',
  caption: 'In Profile — Hero Portrait',
};

export const NEXT_CARD_MEDIA: ProfileAsset = {
  src: 'https://static.wixstatic.com/media/08c165_174e64d8ceba4e29a30096cd6a762b55~mv2.png',
  fallbackSrc: card3BgFallback,
  alt: 'Soft blurred pink editorial portrait backdrop matching hero',
  objectPosition: 'object-center',
  caption: 'Experiences & Education Blurred Backdrop',
};

export const CARD_SHAPE_MASKS = {
  card1: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798407505/card_1_shape.png',
  card2: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798407505/card_2_shape.png',
} as const;

export const CARD_SHAPE_OUTLINES = {
  card1: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798426099/card_1_outline.png',
  card2: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798426101/card_2_outline.png',
} as const;

export const STICKER_URLS = {
  lightStar: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417431/light_star.png',
  purpleHeart: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417418/purple_heart.png',
  yellowStar: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417413/yellow_star.png',
  apple: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417433/apple.png',
  pinkFlower: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417436/pink_flower.png',
  boom: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417414/boom.png',
  pencil: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417433/pencil.png',
  dog: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417414/dog.png',
  blueButton: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417413/blue_button.png',
  cloud: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798417431/cloud.png',
} as const;

export const NAV_HOVER_MARKINGS = {
  about: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798421757/home_about_hover.png',
  contact: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798421759/home_contact_hover.png',
  year: 'https://res.cloudinary.com/vlxvyibq/image/upload/v1798421757/home_year_hover.png',
  achievements:
    'https://res.cloudinary.com/vlxvyibq/image/upload/v1798421759/home_achievements_hover.png',
} as const;

export const HERO_ABOUT = {
  heading: "Hi, I'm Cyra. And I just can't pick one.",
  paragraph1: 'Especially when it comes to mediums.',
  paragraph2Before:
    'Fortunately, I want to leave it that way. My work moves between design, photography, and film, exploring different ways of ',
  paragraph2Highlight: 'translating stories into experiences',
  paragraph2After:
    ". At the heart of my practice is a desire to build worlds people can care about, while keeping an eye on what's next and where the creative scene is headed to.",
};

export const DISCIPLINES: DisciplineItem[] = [
  {
    index: '01',
    title: 'DESIGN',
    description:
      'creative direction, editorial photography, graphic design, illustration, layout design, typography',
  },
  {
    index: '02',
    title: 'PRODUCTION',
    description:
      'screenwriting, storyboarding, video editing, color grading, and acting',
  },
  {
    index: '03',
    title: 'MANAGEMENT',
    description:
      'marketing strategy, campaign development, project coordination, events facilitation',
  },
];

export const CONTACT_INFO = {
  heading: 'Digital Whereabouts',
  email: 'cyra.dematawaran@gmail.com',
  emailHref: 'mailto:cyra.dematawaran@gmail.com',
  socials: [
    {label: 'Facebook', href: 'https://www.facebook.com/cyra.dematawaran'},
    {label: 'Instagram', href: 'https://www.instagram.com/cybd_/'},
    {label: 'TikTok', href: 'https://www.tiktok.com/@cyrabd?lang=fr'},
    {label: 'YouTube', href: 'https://www.youtube.com/@cyrabd'},
    {label: 'LinkedIn', href: 'https://www.linkedin.com/in/cyra-dematawaran-009579344/'},
  ] satisfies ContactSocialLink[],
};

export const EXPERIENCE_TIMELINE: TimelineYearGroup[] = [
  {
    year: '2026',
    id: 'timeline-2026',
    alignIndex: 1, // Aligned with "Throw A Fit!"
    entries: [
      {title: 'SBAPN by XYVRL', role: 'Creative Director'},
      {title: 'Throw A Fit!', role: 'Producer, Creative Director'},
      {title: 'emole (エモル) BUMP PH', role: 'Marketing Intern'},
    ],
  },
  {
    year: '2025',
    id: 'timeline-2025',
    alignIndex: 0,
    entries: [{title: 'BenildeFilm Media Committee', role: 'Creative Head'}],
  },
  {
    year: '2024',
    id: 'timeline-2024',
    alignIndex: 0,
    entries: [{title: 'De La Salle-College of Saint Benilde', role: 'ABFILM'}],
  },
  {
    year: '2023',
    id: 'timeline-2023',
    alignIndex: 3, // Aligned with "UST Sinagtala"
    entries: [
      {title: 'Bring On The Roar', role: 'Creative Director'},
      {title: 'UST Tiger TV', role: 'Graphics Staff'},
      {title: 'UST-SHS Student Council', role: 'Creatives Co-Director'},
      {title: 'UST Sinagtala', role: 'Marketing Head'},
    ],
  },
  {
    year: '2022',
    id: 'timeline-2022',
    alignIndex: 0,
    entries: [
      {
        title: 'University of Santo Tomas-Senior High School',
        role: 'Music, Arts, and Design',
      },
    ],
  },
];

export interface AchievementItem {
  index: string;
  title: string;
  detail?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    title: 'Top 10 Finalist, 9th Sine Kabataan',
  },
  {
    index: '02',
    title: 'Best Actress, CineMapua 2026',
  },
  {
    index: '03',
    title: 'Official Participant, Sumedang Short Film Festival 2025',
    detail: 'for Permanent Markers, short film directed and edited by Cyra',
  },
  {
    index: '04',
    title: 'Official Selection, Lift-Off Global Network 2025',
    detail: 'for 50/50, short film directed and edited by Cyra',
  },
  {
    index: '05',
    title: 'Awarded 3rd Place for Ditto Sarmiento Journalism Cup',
    detail: 'a nationwide infographic competition',
  },
];
