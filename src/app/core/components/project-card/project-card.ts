import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowRight } from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Project } from '../../../data/portfolio.data';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, TranslatePipe, NgIcon],
  viewProviders: [provideIcons({ lucideArrowRight })],
  templateUrl: './project-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class ProjectCard {
  readonly project = input.required<Project>();
  protected readonly lang = inject(LanguageService).lang;
}
