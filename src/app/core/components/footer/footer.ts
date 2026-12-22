import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowRight } from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';
import { portfolioData } from '../../../data/portfolio.data';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, NgIcon],
  viewProviders: [provideIcons({ lucideArrowRight })],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly data = portfolioData;
  protected readonly lang = inject(LanguageService).lang;
  protected readonly year = new Date().getFullYear();
  protected readonly social = [
    { label: 'GitHub', url: portfolioData.social.github },
    { label: 'LinkedIn', url: portfolioData.social.linkedin },
    { label: 'Instagram', url: portfolioData.social.instagram },
  ];
}
