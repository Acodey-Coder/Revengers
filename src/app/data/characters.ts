import { Character } from '../models/character.model';

/**
 * REVENGERS character roster.
 * Biographies and powers are only included where officially confirmed.
 * Unconfirmed origins, relationships, and invented aliases are omitted.
 */
export const CHARACTERS: Character[] = [
  {
    id: 'alpha-knight',
    slug: 'alpha-knight',
    name: 'Alpha Knight',
    category: 'hero',
    role: 'Hero / Team Leader',
    shortIntro:
      'A courageous protector and one of the leading figures of REVENGERS.',
    bio: 'Alpha Knight carries the responsibility of keeping humanity\'s hope alive after Earth\'s destruction. Determined, courageous, and protective, he promises to find humanity\'s survivors and help rebuild the world. He appears bald with a thick black beard, wearing a white hooded outfit with gold symbols and a distinctive white-and-gold warrior aesthetic.',
    image: 'assets/images/characters/alpha-knight.jpeg',
    featured: true,
    accentColor: '#D4AF37',
    artworkStatus: 'available',
  },
  {
    id: 'miss-hawky',
    slug: 'miss-hawky',
    name: 'Miss Hawky',
    category: 'hero',
    role: 'Hero / Queen of Animals',
    shortIntro:
      'A powerful and regal character with a strong connection to the animal world.',
    bio: 'Miss Hawky is the Queen of Animals — strong, confident, and royal. She is known for her long wavy black hair, golden antler crown, green-and-gold royal armor, and a fur shoulder cape.',
    image: 'assets/images/characters/miss-hawky.jpeg',
    featured: true,
    accentColor: '#2E8B57',
    artworkStatus: 'available',
  },
  {
    id: 'otter-boy',
    slug: 'otter-boy',
    name: 'Otter Boy',
    category: 'hero',
    role: 'Hero / Inventor',
    shortIntro:
      'An intelligent otter-like inventor who brings technical knowledge and creativity to the team.',
    bio: 'Otter Boy is an otter-like character — not a human boy — who is intelligent, emotional, and curious. He analyses mysterious energy phenomena and develops the Void Drift Machine to help the team explore the unknown.',
    image: 'assets/images/characters/otter-boy.jpeg',
    featured: true,
    accentColor: '#6EC8FF',
    artworkStatus: 'available',
  },
  {
    id: 'steel-joker',
    slug: 'steel-joker',
    name: 'Steel Joker',
    category: 'anti-hero',
    role: 'Anti-Hero / Lone Operative',
    shortIntro:
      'A mysterious and unpredictable lone operative with a dark personality.',
    bio: 'Steel Joker is chaotic, unpredictable, and dangerous. He wears heavy black and olive armor, a long torn coat, messy tied-up hair, and a mechanical voice-modulator mask. Signature quote: "Chaos is the punchline."',
    image: 'assets/images/characters/steel-joker.jpeg',
    accentColor: '#C0C8D8',
    artworkStatus: 'available',
  },
  {
    id: 'silas',
    slug: 'silas',
    name: 'Silas',
    category: 'hero',
    role: 'Tactical Specialist',
    power: 'Tactical Foresight',
    powers: ['Tactical Foresight'],
    shortIntro:
      'A tactical specialist who anticipates situations and predicts possible next moves.',
    bio: 'Silas uses Tactical Foresight to understand threats, anticipate enemy actions, and support strategic decisions. His detailed origin and visual appearance require confirmation.',
    image: 'assets/images/characters/silas.jpeg',
    accentColor: '#7A5CFF',
    artworkStatus: 'available',
  },
  {
    id: 'zara',
    slug: 'zara',
    name: 'Zara',
    category: 'hero',
    role: 'Communications Specialist',
    power: 'Signal Manipulation',
    powers: ['Signal Manipulation'],
    shortIntro:
      'A communications specialist with the ability to manipulate signals.',
    bio: 'Zara\'s Signal Manipulation makes her valuable in situations involving communication and mysterious transmissions. Her detailed origin and visual appearance require confirmation.',
    image: 'assets/images/characters/zara.jpeg',
    accentColor: '#B66CFF',
    artworkStatus: 'available',
  },
  {
    id: 'salamander-king',
    slug: 'salamander-king',
    name: 'Salamander King',
    category: 'villain',
    role: 'Major Villain',
    shortIntro:
      'One of the most dangerous figures in the REVENGERS universe.',
    bio: 'Salamander King launched the nuclear attack that destroyed Earth and changed humanity\'s fate forever. His actions are a major reason humanity must fight for survival and rebuild civilization. His established salamander identity and original character design are preserved.',
    image: 'assets/images/characters/salamander-king.jpeg',
    accentColor: '#FF5C5C',
    artworkStatus: 'available',
  },
  {
    id: 'beam-maschine',
    slug: 'beam-maschine',
    name: 'Beam Maschine',
    category: 'villain',
    role: 'Villain',
    shortIntro:
      'A powerful mechanical threat with heavily armored construction and advanced energy systems.',
    bio: 'Beam Maschine appears in dark gunmetal armor with yellow-gold warning details, mechanical cables, glowing purple energy components, and a powerful chest reactor. Exact origin, abilities, and backstory require confirmation.',
    image: 'assets/images/characters/beam-maschine.jpeg',
    accentColor: '#FF8A3D',
    artworkStatus: 'available',
  },
  {
    id: 'direwolf',
    slug: 'direwolf',
    name: 'Direwolf',
    category: 'villain',
    role: 'Villain / Threat',
    shortIntro:
      'A fearsome wolf-like character with a savage and intimidating presence.',
    bio: 'Direwolf is aggressive and intimidating — a large white-and-gray wolf with glowing purple eyes, scars, and dark battle armor. Specific powers and backstory require confirmation.',
    image: 'assets/images/characters/direwolf.jpeg',
    accentColor: '#7A8BA8',
    artworkStatus: 'available',
  },
  {
    id: 'koba',
    slug: 'koba',
    name: 'Koba',
    category: 'villain',
    role: 'Samurai Warrior',
    power: 'Matter Manipulation',
    powers: ['Matter Manipulation'],
    shortIntro:
      'An orphaned samurai warrior who can manipulate surrounding matter.',
    bio: 'Koba is an orphan who wears all-black samurai-style armor, a dark hat, and a long cloak. Blind in one eye, he can manipulate matter similar to controlling surrounding material. His detailed personality and history require confirmation.',
    image: 'assets/images/characters/koba.jpeg',
    accentColor: '#A84BFF',
    artworkStatus: 'available',
  },
  {
    id: 'nightwalker',
    slug: 'nightwalker',
    name: 'Nightwalker',
    category: 'villain',
    role: 'Mysterious Warrior',
    shortIntro:
      'A dark and intimidating warrior with a mysterious identity.',
    bio: 'Nightwalker wears dark armor with a masked face, long hair, and red-and-black clothing in a distinctive dark warrior aesthetic. Origin, allegiance, powers, and backstory require confirmation.',
    image: 'assets/images/characters/nightwalker.jpeg',
    accentColor: '#4A3A6A',
    artworkStatus: 'available',
  },
];

export const LEAD_CHARACTERS = CHARACTERS.filter((c) => c.featured);

export function getCharacterBySlug(slug: string): Character | undefined {
  return CHARACTERS.find((c) => c.slug === slug);
}

export function getCharactersByFilter(
  filter: 'all' | 'hero' | 'villain' | 'anti-hero'
): Character[] {
  if (filter === 'all') {
    return CHARACTERS;
  }
  if (filter === 'hero') {
    return CHARACTERS.filter((c) => c.category === 'hero' || c.category === 'lead');
  }
  return CHARACTERS.filter((c) => c.category === filter);
}
