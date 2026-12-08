import { Component } from '@angular/core';
import { LEAD_CHARACTERS } from '../../data/characters';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { CharacterCardComponent } from '../../shared/components/character-card/character-card.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-leads',
  standalone: true,
  imports: [SectionHeadingComponent, CharacterCardComponent, RevealDirective],
  templateUrl: './leads.component.html',
  styleUrl: './leads.component.scss',
})
export class LeadsComponent {
  readonly leads = LEAD_CHARACTERS;
}
