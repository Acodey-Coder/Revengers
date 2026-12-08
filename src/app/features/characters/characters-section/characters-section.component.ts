import { Component, computed, signal } from '@angular/core';
import { getCharactersByFilter } from '../../../data/characters';
import { CharacterFilter } from '../../../models/character.model';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { CharacterCardComponent } from '../../../shared/components/character-card/character-card.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-characters-section',
  standalone: true,
  imports: [SectionHeadingComponent, CharacterCardComponent, RevealDirective],
  templateUrl: './characters-section.component.html',
  styleUrl: './characters-section.component.scss',
})
export class CharactersSectionComponent {
  readonly filters: { id: CharacterFilter; label: string }[] = [
    { id: 'all', label: 'All Characters' },
    { id: 'hero', label: 'Heroes' },
    { id: 'villain', label: 'Villains' },
    { id: 'anti-hero', label: 'Anti-Heroes' },
  ];

  readonly activeFilter = signal<CharacterFilter>('all');
  readonly characters = computed(() => getCharactersByFilter(this.activeFilter()));

  setFilter(filter: CharacterFilter): void {
    this.activeFilter.set(filter);
  }
}
