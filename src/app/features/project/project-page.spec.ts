import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { portfolioData } from '../../data/portfolio.data';
import { ProjectPage } from './project-page';

describe('ProjectPage', () => {
  it('renders every project with one h1 and its repository link', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideTranslateService()],
    });
    for (const project of portfolioData.projects) {
      const fixture = TestBed.createComponent(ProjectPage);
      fixture.componentRef.setInput('id', project.id);
      await fixture.whenStable();
      const el = fixture.nativeElement as HTMLElement;

      expect(el.querySelectorAll('h1').length).toBe(1);
      expect(el.querySelector(`a[href="${project.code}"]`)).toBeTruthy();
    }
  });
});
