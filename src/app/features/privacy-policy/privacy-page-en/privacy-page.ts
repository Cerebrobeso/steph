import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { seoData } from '../../../data/seo.data';
import { SeoService } from '../../../shared/services/seo.service';

@Component({
  selector: 'app-privacy-page',
  imports: [RouterLink],
  templateUrl: './privacy-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyPage {
  constructor() {
    inject(SeoService).setMetaTags(seoData.privacyEn);
  }
}
