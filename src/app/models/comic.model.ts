export type ReadingStatus = 'available' | 'coming-soon' | 'in-progress';

export interface Comic {
  id: string;
  slug: string;
  chapterNumber: number;
  title: string;
  synopsis: string;
  tagline?: string;
  status: ReadingStatus;
  coverImage: string;
  featured?: boolean;
  pages?: string[];
  artworkStatus: 'available' | 'placeholder';
}
