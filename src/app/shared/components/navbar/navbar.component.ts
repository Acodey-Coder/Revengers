import {
  Component,
  HostListener,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideMenu, LucideX } from '@lucide/angular';
import { NAV_ITEMS, SITE_CONFIG } from '../../../data/navigation';
import { ScrollService } from '../../../core/services/scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, LucideMenu, LucideX],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private readonly router = inject(Router);
  private readonly scroll = inject(ScrollService);

  readonly brand = SITE_CONFIG.brandName;
  readonly items = NAV_ITEMS;
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  async navigateTo(fragment: string): Promise<void> {
    this.closeMenu();
    const url = this.router.url.split('?')[0].split('#')[0];
    const onHome = url === '/' || url === '';
    if (!onHome) {
      await this.router.navigate(['/'], { fragment });
      setTimeout(() => this.scroll.scrollToFragment(fragment), 100);
      return;
    }
    this.scroll.scrollToFragment(fragment);
  }
}
