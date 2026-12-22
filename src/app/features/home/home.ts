import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowRight,
  lucideMinus,
  lucidePause,
  lucidePlay,
  lucidePlus,
} from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Contact } from '../../core/components/contact/contact';
import { ProjectCard } from '../../core/components/project-card/project-card';
import { portfolioData } from '../../data/portfolio.data';
import { seoData } from '../../data/seo.data';
import { LanguageService } from '../../shared/services/language.service';
import { SeoService } from '../../shared/services/seo.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, TranslatePipe, Contact, ProjectCard, NgIcon],
  viewProviders: [
    provideIcons({ lucideArrowRight, lucideMinus, lucidePause, lucidePlay, lucidePlus }),
  ],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly data = portfolioData;
  protected readonly lang = inject(LanguageService).lang;
  protected readonly marqueePaused = signal(false);
  /** Skill level 1-3 to its written label */
  protected readonly levels = ['misc.base', 'misc.medium', 'misc.advanced'];

  constructor() {
    inject(SeoService).setMetaTags(seoData.home);
  }
}
