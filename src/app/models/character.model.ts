export type CharacterCategory = 'hero' | 'villain' | 'anti-hero' | 'lead';

export type CharacterFilter = 'all' | 'hero' | 'villain' | 'anti-hero';

export interface Character {
  id: string;
  slug: string;
  name: string;
  aka?: string;
  category: CharacterCategory;
  role?: string;
  power?: string;
  powers?: string[];
  shortIntro: string;
  bio?: string;
  image: string;
  featured?: boolean;
  accentColor?: string;
  artworkStatus: 'available' | 'placeholder';
}
