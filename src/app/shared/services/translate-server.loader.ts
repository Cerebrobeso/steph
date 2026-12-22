import { makeStateKey, TransferState } from '@angular/core';
import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import en from '../../../../public/i18n/en.json';
import it from '../../../../public/i18n/it.json';

// Bundled, not read from disk: during the build dist/ still holds the previous translations.
const translations: Record<string, TranslationObject> = { it, en };

export class TranslateServerLoader implements TranslateLoader {
  constructor(private transferState: TransferState) {}

  getTranslation(lang: string): Observable<TranslationObject> {
    this.transferState.set(
      makeStateKey<TranslationObject>('transfer-translate-' + lang),
      translations[lang],
    );
    return of(translations[lang]);
  }
}

export function translateServerLoaderFactory(transferState: TransferState) {
  return new TranslateServerLoader(transferState);
}
