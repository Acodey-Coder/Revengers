import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { Character } from '../../../models/character.model';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [RouterLink, LucideArrowRight],
  templateUrl: './character-card.component.html',
  styleUrl: './character-card.component.scss',
})
export class CharacterCardComponent {
  @Input({ required: true }) character!: Character;
  @Input() variant: 'gallery' | 'lead' = 'gallery';

  categoryLabel(category: Character['category']): string {
    switch (category) {
      case 'anti-hero':
        return 'Anti-Hero';
      case 'lead':
        return 'Lead';
      default:
        return category.charAt(0).toUpperCase() + category.slice(1);
    }
  }
}
