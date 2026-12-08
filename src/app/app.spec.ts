import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app shell with header, router outlet, and footer', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance).toBeTruthy();
    expect(el.querySelector('header.site-header')).toBeTruthy();
    expect(el.querySelector('router-outlet')).toBeTruthy();
    expect(el.querySelector('footer.site-footer')).toBeTruthy();
    fixture.destroy();
  });

  it('toggles language RTL/LTR and validates waitlist dispatch email', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const langBtn = el.querySelector('[data-testid="lang-toggle"]') as HTMLButtonElement;
    langBtn.click();
    fixture.detectChanges();
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dir).toBe('ltr');

    const form = el.querySelector('form.dispatch-form') as HTMLFormElement;
    const input = el.querySelector('#waitlist-email') as HTMLInputElement;
    input.value = 'invalid';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(el.querySelector('[data-testid="waitlist-error"]')).toBeTruthy();

    input.value = 'collector@waqar.sa';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(el.querySelector('[data-testid="waitlist-success"]')?.textContent).toContain('collector@waqar.sa');

    fixture.destroy();
  });
});
