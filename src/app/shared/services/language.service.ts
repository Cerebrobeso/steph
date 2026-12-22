import { computed, DOCUMENT, effect, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Lang } from '../../data/portfolio.data';

const STORAGE_KEY = 'user-language';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private translate = inject(TranslateService);
  private document = inject(DOCUMENT);

  readonly lang = computed<Lang>(() => (this.translate.currentLang() === 'en' ? 'en' : 'it'));

  constructor() {
    effect(() => (this.document.documentElement.lang = this.lang()));
  }

  set(lang: Lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    this.translate.use(lang);
  }

  /** Browser only: apply the saved choice after hydration */
  restore() {
    if (localStorage.getItem(STORAGE_KEY) === 'en') this.translate.use('en');
  }
}
