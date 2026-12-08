import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HeroSectionComponent } from './hero-section.component';
import { BattleBannerComponent } from './battle-banner.component';
import { MysteryBannerComponent } from './mystery-banner.component';
import { UniverseComponent } from '../universe/universe.component';
import { LeadsComponent } from '../leads/leads.component';
import { ComicsSectionComponent } from '../comics/comics-section/comics-section.component';
import { CharactersSectionComponent } from '../characters/characters-section/characters-section.component';
import { CharacterCommissionComponent } from '../character-commission/character-commission.component';
import { ContactComponent } from '../contact/contact.component';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroSectionComponent,
    UniverseComponent,
    LeadsComponent,
    ComicsSectionComponent,
    MysteryBannerComponent,
    BattleBannerComponent,
    CharactersSectionComponent,
    CharacterCommissionComponent,
    ContactComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly scroll = inject(ScrollService);

  ngOnInit(): void {
    this.route.fragment.subscribe((fragment) => {
      if (fragment) {
        setTimeout(() => this.scroll.scrollToFragment(fragment), 50);
      }
    });
  }
}
