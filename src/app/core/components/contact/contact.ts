import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

// Base64 keeps the address out of the HTML and the sources scrapers read; it is not encryption.
const CONTACT = 'c3RlZmFub3NpbHZlc3Ryb0BnbWFpbC5jb20=';

@Component({
  selector: 'app-contact',
  imports: [TranslatePipe],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private document = inject(DOCUMENT);

  write() {
    this.document.defaultView!.location.href = 'mailto:' + atob(CONTACT);
  }
}
