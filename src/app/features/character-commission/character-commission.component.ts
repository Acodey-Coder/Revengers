import { Component } from '@angular/core';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { AnimatedBackgroundComponent } from '../../shared/components/animated-background/animated-background.component';

@Component({
  selector: 'app-character-commission',
  standalone: true,
  imports: [SectionHeadingComponent, RevealDirective, AnimatedBackgroundComponent],
  templateUrl: './character-commission.component.html',
  styleUrl: './character-commission.component.scss',
})
export class CharacterCommissionComponent {}
