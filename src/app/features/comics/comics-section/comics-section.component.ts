import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMICS } from '../../../data/comics';
import { Comic } from '../../../models/comic.model';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-comics-section',
  standalone: true,
  imports: [SectionHeadingComponent, RevealDirective, RouterLink],
  templateUrl: './comics-section.component.html',
  styleUrl: './comics-section.component.scss',
})
export class ComicsSectionComponent {
  readonly comics = COMICS;
  /** Duplicated for a seamless infinite marquee loop. */
  readonly loopSlides: Comic[] = [...COMICS, ...COMICS];
  readonly paused = signal(false);

  trackSlide(index: number, comic: Comic): string {
    return `${comic.id}-${index}`;
  }
}
