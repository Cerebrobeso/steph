import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PrivacyPage } from './privacy-page';

describe('PrivacyPage', () => {
  it('has a single h1', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(PrivacyPage);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelectorAll('h1').length).toBe(1);
  });
});
