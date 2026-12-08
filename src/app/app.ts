import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Subscription, filter } from 'rxjs';
import { StoreService } from './core/store/store.service';

const EMAIL_PATTERN = /^[^\s@.]+(?:\.[^\s@.]+)*@(?:[^\s@.]+\.)+[^\s@.]{2,}$/;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('scrollFill')
  private scrollFillRef?: ElementRef<HTMLElement>;

  readonly store = inject(StoreService);
  private readonly router = inject(Router);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);

  private gsapCtx: gsap.Context | null = null;
  private routerSub: Subscription | null = null;

  readonly email = signal('');
  readonly waitlistError = signal('');
  readonly waitlistSaved = signal('');

  // Checkout fields inside Cart drawer
  readonly customerName = signal('');
  readonly customerPhone = signal('');
  readonly customerAddress = signal('');

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const shell = this.hostRef.nativeElement.querySelector('.app-shell') as HTMLElement | null;
    if (!shell) {
      return;
    }

    if (typeof window.matchMedia !== 'function') {
      shell.setAttribute('data-gsap-ready', 'true');
      shell.setAttribute('data-scroll-progress', '0.000');
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      gsap.registerPlugin(ScrollTrigger);

      this.gsapCtx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: '.app-main',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = Math.min(1, Math.max(0, self.progress));
            const el = this.scrollFillRef?.nativeElement;
            if (el) {
              el.style.transform = `scaleX(${p.toFixed(4)})`;
            }
            shell.setAttribute('data-scroll-progress', p.toFixed(3));
          },
        });

        shell.setAttribute('data-gsap-ready', 'true');
        shell.setAttribute('data-scroll-progress', '0.000');
      }, this.hostRef.nativeElement);
    });

    this.routerSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => {
        this.store.setMobileMenu(false);
        this.ngZone.runOutsideAngular(() => {
          requestAnimationFrame(() => ScrollTrigger.refresh());
        });
      });
  }

  ngOnDestroy(): void {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
      this.routerSub = null;
    }
    if (this.gsapCtx) {
      this.gsapCtx.revert();
      this.gsapCtx = null;
    }
  }

  toggleLanguage(): void {
    this.store.toggleLang();
    if (this.waitlistError()) {
      this.waitlistError.set(this.store.copy().waitlistError);
    }
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      this.ngZone.runOutsideAngular(() => {
        requestAnimationFrame(() => ScrollTrigger.refresh());
      });
    }
  }

  onEmailInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.email.set(target ? target.value : '');
    if (this.waitlistError()) {
      this.waitlistError.set('');
    }
  }

  onWaitlistSubmit(event: Event): void {
    event.preventDefault();
    const candidate = this.email().trim();
    if (!EMAIL_PATTERN.test(candidate)) {
      this.waitlistError.set(this.store.copy().waitlistError);
      return;
    }
    this.waitlistError.set('');
    this.waitlistSaved.set(candidate);
  }

  onCheckoutField(field: 'name' | 'phone' | 'address', event: Event): void {
    const val = (event.target as HTMLInputElement | null)?.value ?? '';
    if (field === 'name') {
      this.customerName.set(val);
    } else if (field === 'phone') {
      this.customerPhone.set(val);
    } else {
      this.customerAddress.set(val);
    }
    if (this.store.checkoutError()) {
      this.store.checkoutError.set('');
    }
  }

  submitCheckout(event: Event): void {
    event.preventDefault();
    const ok = this.store.submitOrder(
      this.customerName(),
      this.customerPhone(),
      this.customerAddress(),
    );
    if (ok) {
      this.customerName.set('');
      this.customerPhone.set('');
      this.customerAddress.set('');
    }
  }
}
