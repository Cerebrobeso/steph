import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-privacy-banner',
  imports: [RouterLink, TranslatePipe, NgIcon],
  viewProviders: [provideIcons({ lucideX })],
  templateUrl: './privacy-banner.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyBanner {
  protected readonly lang = inject(LanguageService).lang;
  protected readonly visible = signal(true);
}
