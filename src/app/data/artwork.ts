/**
 * REVENGERS original artwork registry.
 * Clean copies served from public/assets/revengers/comics/.
 *
 * Enter the Story slides come from /comic (1.jpeg … 13.jpeg),
 * ordered by filename number.
 */

export interface ArtworkAsset {
  id: string;
  title: string;
  src: string;
  originalFile: string;
  tagline: string;
  story: string;
  placement: string;
  available: boolean;
}

const storySlides: ArtworkAsset[] = Array.from({ length: 13 }, (_, index) => {
  const n = index + 1;
  const pad = String(n).padStart(2, '0');
  return {
    id: `slide-${n}`,
    title: `Slide ${n}`,
    src: `assets/revengers/comics/slide-${pad}.jpeg`,
    originalFile: `${n}.jpeg`,
    tagline: `STORY SLIDE ${n}`,
    story: `REVENGERS story slide ${n}.`,
    placement: `Comics — Enter the Story, slide ${n}`,
    available: true,
  };
});

export const ARTWORK: ArtworkAsset[] = [
  ...storySlides,

  // --- Still used elsewhere on the site (hero / universe / banners) ---
  {
    id: 'broken-world',
    title: 'Revengerz: A Broken World Left Behind',
    src: 'assets/revengers/comics/broken-world-left-behind.png',
    originalFile: 'Revengerz_ A Broken World Left Behind.png',
    tagline: 'DIFFERENT PATHS. A SHARED PURPOSE. HUMANITY LIVES ON.',
    story:
      'Alpha, Hawky, Steel Joker and Otter Boy in a spaceship cockpit; burning Earth outside.',
    placement: 'Universe introduction, Earth destruction / evacuation story',
    available: true,
  },
  {
    id: 'into-tomorrow',
    title: 'Revengerz 0001: Into Tomorrow',
    src: 'assets/revengers/comics/into-tomorrow.png',
    originalFile: 'Revengerz 0001_ Into Tomorrow.png',
    tagline: 'LEAVING A BROKEN WORLD... TOWARDS A BRIGHTER TOMORROW.',
    story: 'Ship 0001 cockpit, crew, safe-zone navigation and escaping Earth.',
    placement: 'Ship 0001 feature, cinematic hero/story banner',
    available: true,
  },
  {
    id: 'chapter-3-preview',
    title: 'The Revengers: Chapter 3 preview',
    src: 'assets/revengers/comics/chapter-3-preview.png',
    originalFile: 'The Revengers_ Chapter 3 preview.png',
    tagline: 'DIFFERENT POWERS. ONE PURPOSE.',
    story: 'Character lineup and alliance / artifact teaser.',
    placement: 'Comic library preview, chapter teaser',
    available: true,
  },
  {
    id: 'cockpit-toward-tomorrow',
    title: 'Revengerz: Cockpit Toward Tomorrow',
    src: 'assets/revengers/comics/cockpit-toward-tomorrow.png',
    originalFile: 'Revengerz_ Cockpit Toward Tomorrow.png',
    tagline: 'PEOPLE STRONGER TOGETHER.',
    story: 'Crew cockpit scene with damaged Earth and destination safe-zone display.',
    placement: 'Universe / evacuation story section',
    available: true,
  },
  {
    id: 'final-battle',
    title: 'The Final Battle Begins',
    src: 'assets/revengers/comics/final-battle-begins.png',
    originalFile: 'The final battle begins.png',
    tagline: 'THE FINAL BATTLE BEGINS.',
    story:
      'Large-scale final battle: Revengers versus Salamander King and his legions.',
    placement: 'Featured battle banner, villain showcase',
    available: true,
  },
  {
    id: 'cockpit-escape',
    title: 'Cockpit Escape Above a Burning World',
    src: 'assets/revengers/comics/cockpit-escape-burning-world.png',
    originalFile: 'Cockpit Escape Above a Burning World.png',
    tagline: 'A SHARED PURPOSE. HUMANITY LIVES ON.',
    story: 'Wide cockpit illustration, team and escaping ships above a burning world.',
    placement: 'Wide cinematic background / comic feature',
    available: true,
  },
  {
    id: 'first-strike',
    title: 'The Revengers: First Strike',
    src: 'assets/revengers/comics/first-strike.png',
    originalFile: 'The Revengers_ First Strike.png',
    tagline: 'THE BATTLE BEGINS…',
    story: 'Team charging into battle against a giant behemoth.',
    placement: 'Character commission / action reference',
    available: true,
  },
  {
    id: 'unknown-signal',
    title: 'The Unknown Signal Aftermath',
    src: 'assets/revengers/comics/unknown-signal-aftermath.png',
    originalFile: 'The Unknown Signal Aftermath.png',
    tagline: 'WE HAVE ONE CHARACTER ON OUR SIDE... AND IT’S TIME YOU MEET THEM...',
    story: 'Behemoth aftermath, mysterious phone and unknown holographic message.',
    placement: 'Mystery banner',
    available: true,
  },
];

export function getArtwork(id: string): ArtworkAsset | undefined {
  return ARTWORK.find((a) => a.id === id);
}

export const AVAILABLE_ARTWORK = ARTWORK.filter((a) => a.available);

/** Enter the Story slide ids ordered by comic/1.jpeg … comic/13.jpeg */
export const STORY_SEQUENCE_IDS = [
  'slide-1',
  'slide-2',
  'slide-3',
  'slide-4',
  'slide-5',
  'slide-6',
  'slide-7',
  'slide-8',
  'slide-9',
  'slide-10',
  'slide-11',
  'slide-12',
  'slide-13',
] as const;
