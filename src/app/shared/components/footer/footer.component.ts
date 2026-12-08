import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  LucideAtSign,
  LucideGlobe,
  LucideMail,
  LucideShare2,
} from '@lucide/angular';
import { NAV_ITEMS, SITE_CONFIG } from '../../../data/navigation';
import { ScrollService } from '../../../core/services/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LucideGlobe, LucideShare2, LucideMail, LucideAtSign],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly router = inject(Router);
  private readonly scroll = inject(ScrollService);

  readonly config = SITE_CONFIG;
  readonly items = NAV_ITEMS;
  readonly year = new Date().getFullYear();
  readonly hasSocialLinks = SITE_CONFIG.socialLinks.some((link) => link.enabled);

  async navigateTo(fragment: string): Promise<void> {
    const onHome =
      this.router.url === '/' || this.router.url.startsWith('/#') || this.router.url === '';
    if (!onHome) {
      await this.router.navigate(['/'], { fragment });
      setTimeout(() => this.scroll.scrollToFragment(fragment), 80);
      return;
    }
    this.scroll.scrollToFragment(fragment);
  }
}
