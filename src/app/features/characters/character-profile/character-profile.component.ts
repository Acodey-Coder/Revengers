import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { LucideArrowLeft } from '@lucide/angular';
import { getCharacterBySlug } from '../../../data/characters';
import { AnimatedBackgroundComponent } from '../../../shared/components/animated-background/animated-background.component';

@Component({
  selector: 'app-character-profile',
  standalone: true,
  imports: [RouterLink, LucideArrowLeft, AnimatedBackgroundComponent],
  templateUrl: './character-profile.component.html',
  styleUrl: './character-profile.component.scss',
})
export class CharacterProfileComponent {
  private readonly route = inject(ActivatedRoute);

  readonly character = toSignal(
    this.route.paramMap.pipe(map((params) => getCharacterBySlug(params.get('slug') ?? ''))),
    { initialValue: undefined }
  );

  categoryLabel(category?: string): string {
    if (!category) return '';
    if (category === 'anti-hero') return 'Anti-Hero';
    return category.charAt(0).toUpperCase() + category.slice(1);
  }
}
