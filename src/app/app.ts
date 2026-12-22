import { afterNextRender, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Footer } from './core/components/footer/footer';
import { Header } from './core/components/header/header';
import { jsonLd } from './data/seo.data';
import { PrivacyBanner } from './shared/components/privacy-banner/privacy-banner';
import { JsonLdService } from './shared/services/json-ld.service';
import { LanguageService } from './shared/services/language.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslatePipe, Header, Footer, PrivacyBanner],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  constructor() {
    const translate = inject(TranslateService);
    const language = inject(LanguageService);
    translate.addLangs(['it', 'en']);
    inject(JsonLdService).insertSchema(jsonLd);
    afterNextRender(() => language.restore());
  }

  // With <base href> a bare "#main" would navigate to the home page
  protected skip(event: Event, main: HTMLElement) {
    event.preventDefault();
    main.focus();
  }
}
