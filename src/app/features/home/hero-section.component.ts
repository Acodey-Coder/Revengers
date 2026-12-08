import { Component, inject } from '@angular/core';
import { LucideChevronDown } from '@lucide/angular';
import { AnimatedBackgroundComponent } from '../../shared/components/animated-background/animated-background.component';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [AnimatedBackgroundComponent, LucideChevronDown],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent {
  private readonly scroll = inject(ScrollService);

  goTo(fragment: string): void {
    this.scroll.scrollToFragment(fragment);
  }
}
