import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowRight } from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Contact } from '../../core/components/contact/contact';
import { ProjectCard } from '../../core/components/project-card/project-card';
import { portfolioData } from '../../data/portfolio.data';
import { projectSeo } from '../../data/seo.data';
import { LanguageService } from '../../shared/services/language.service';
import { SeoService } from '../../shared/services/seo.service';

@Component({
  selector: 'app-project-page',
  imports: [RouterLink, TranslatePipe, Contact, ProjectCard, NgIcon],
  viewProviders: [provideIcons({ lucideArrowRight })],
  templateUrl: './project-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectPage {
  /** Route data */
  readonly id = input.required<string>();

  protected readonly lang = inject(LanguageService).lang;
  private readonly index = computed(() =>
    portfolioData.projects.findIndex((p) => p.id === this.id()),
  );
  protected readonly project = computed(() => portfolioData.projects[this.index()]);
  protected readonly next = computed(
    () => portfolioData.projects[(this.index() + 1) % portfolioData.projects.length],
  );

  constructor() {
    const seo = inject(SeoService);
    effect(() => seo.setMetaTags(projectSeo(this.project())));
  }
}
