import { Comic } from '../models/comic.model';
import { getArtwork, STORY_SEQUENCE_IDS } from './artwork';

const art = (id: string) => getArtwork(id);

/**
 * Story slides for “Enter the Story”.
 * Sequence follows comic/1.jpeg … comic/13.jpeg by filename number.
 */
export const COMICS: Comic[] = STORY_SEQUENCE_IDS.map((id, index) => {
  const asset = art(id)!;
  const slideNumber = index + 1;
  return {
    id,
    slug: `heartbeat${slideNumber}`,
    chapterNumber: slideNumber,
    title: `heartbeat${slideNumber}`,
    synopsis: asset.story,
    tagline: asset.tagline,
    status: 'available' as const,
    coverImage: asset.src,
    featured: index === 0,
    artworkStatus: 'available' as const,
  };
});

export function getComicBySlug(slug: string): Comic | undefined {
  return COMICS.find((c) => c.slug === slug);
}

export function getFeaturedComic(): Comic | undefined {
  return COMICS.find((c) => c.featured) ?? COMICS[0];
}

export function getAdjacentComics(slug: string): {
  previous: Comic | undefined;
  next: Comic | undefined;
} {
  const index = COMICS.findIndex((c) => c.slug === slug);
  if (index < 0) {
    return { previous: undefined, next: undefined };
  }

  return {
    previous: index > 0 ? COMICS[index - 1] : undefined,
    next: index < COMICS.length - 1 ? COMICS[index + 1] : undefined,
  };
}
