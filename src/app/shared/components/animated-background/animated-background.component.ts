import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-animated-background',
  standalone: true,
  templateUrl: './animated-background.component.html',
  styleUrl: './animated-background.component.scss',
})
export class AnimatedBackgroundComponent {
  @Input() intensity: 'low' | 'medium' | 'high' = 'medium';
  @Input() particles = true;
}
