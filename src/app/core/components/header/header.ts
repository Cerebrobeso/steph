import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../../shared/services/language.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  protected readonly language = inject(LanguageService);
  protected readonly languages = ['it', 'en'] as const;
  protected readonly links = [
    { fragment: 'about', label: 'nav.about', width: 'min-w-[94px]' },
    { fragment: 'projects', label: 'nav.projects', width: 'min-w-[92px]' },
    { fragment: 'experience', label: 'nav.experience', width: 'min-w-[114px]' },
    { fragment: 'skills', label: 'nav.skills', width: 'min-w-[126px]' },
  ];
}
