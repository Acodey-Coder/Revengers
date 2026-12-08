import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideBookOpen } from '@lucide/angular';
import { Comic } from '../../../models/comic.model';

@Component({
  selector: 'app-comic-card',
  standalone: true,
  imports: [RouterLink, LucideArrowRight, LucideBookOpen],
  templateUrl: './comic-card.component.html',
  styleUrl: './comic-card.component.scss',
})
export class ComicCardComponent {
  @Input({ required: true }) comic!: Comic;
  @Input() featured = false;

  statusLabel(status: Comic['status']): string {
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
