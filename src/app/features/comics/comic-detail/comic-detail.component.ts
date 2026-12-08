import { Component, DestroyRef, HostListener, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  LucideArrowLeft,
  LucideChevronLeft,
  LucideChevronRight,
  LucideExpand,
  LucideX,
} from '@lucide/angular';
import { map } from 'rxjs';
import { getAdjacentComics, getComicBySlug } from '../../../data/comics';
import { AnimatedBackgroundComponent } from '../../../shared/components/animated-background/animated-background.component';

@Component({
  selector: 'app-comic-detail',
  standalone: true,
  imports: [
    RouterLink,
    LucideArrowLeft,
    LucideChevronLeft,
    LucideChevronRight,
    LucideExpand,
    LucideX,
    AnimatedBackgroundComponent,
  ],
  templateUrl: './comic-detail.component.html',
  styleUrl: './comic-detail.component.scss',
})
export class ComicDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  readonly comic = toSignal(
    this.route.paramMap.pipe(map((params) => getComicBySlug(params.get('slug') ?? ''))),
    { initialValue: undefined }
  );

  readonly neighbors = computed(() => {
    const current = this.comic();
    if (!current) {
      return { previous: undefined, next: undefined };
    }
    return getAdjacentComics(current.slug);
  });

  readonly modalOpen = signal(false);

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.closeModal();
    });

    this.destroyRef.onDestroy(() => {
      document.body.style.overflow = '';
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.modalOpen()) {
      this.closeModal();
    }
  }

  openModal(): void {
    this.modalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    if (!this.modalOpen()) {
      return;
    }
    this.modalOpen.set(false);
    document.body.style.overflow = '';
  }

  statusLabel(status?: string): string {
    switch (status) {
      case 'available':
        return 'Available';
      case 'in-progress':
        return 'In Progress';
      default:
        return 'Coming Soon';
    }
  }
}
