import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-battle-banner',
  standalone: true,
  imports: [RouterLink, LucideArrowRight, RevealDirective],
  templateUrl: './battle-banner.component.html',
  styleUrl: './battle-banner.component.scss',
})
export class BattleBannerComponent {}
