import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { Contact } from './contact';

describe('Contact', () => {
  it('renders a button and no address', async () => {
    TestBed.configureTestingModule({ providers: [provideTranslateService()] });
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const html = (fixture.nativeElement as HTMLElement).innerHTML;

    expect(html).toContain('<button');
    expect(html).not.toMatch(/mailto:|@/);
  });
});
