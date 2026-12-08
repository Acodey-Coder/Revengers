import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-mystery-banner',
  standalone: true,
  imports: [RouterLink, LucideArrowRight, RevealDirective],
  templateUrl: './mystery-banner.component.html',
  styleUrl: './mystery-banner.component.scss',
})
export class MysteryBannerComponent {}
