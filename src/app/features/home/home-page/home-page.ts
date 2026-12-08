import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StoreService } from '../../../core/store/store.service';
import { getFeaturedScents } from '../data/perfumes.data';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage implements AfterViewInit, OnDestroy {
  readonly store = inject(StoreService);
  readonly featuredPerfumes = getFeaturedScents();

  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);
  private gsapCtx: gsap.Context | null = null;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const host = this.hostRef.nativeElement;
    if (typeof window.matchMedia !== 'function') {
      host.setAttribute('data-gsap-ready', 'true');
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.ngZone.runOutsideAngular(() => {
      gsap.registerPlugin(ScrollTrigger);

      this.gsapCtx = gsap.context(() => {
        if (!reducedMotion) {
          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
          tl.from('.hero-reveal', {
            y: 26,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          }).from(
            '.hero-visual-wrap',
            {
              scale: 0.94,
              opacity: 0,
              duration: 1.05,
              clearProps: 'transform,opacity',
            },
            '-=0.65',
          );

          gsap.to('.hero-visual-wrap img', {
            yPercent: -7,
            scale: 1.05,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-testid="section-hero"]',
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          });

          gsap.from('.featured-card', {
            y: 28,
            opacity: 0,
            duration: 0.78,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '[data-testid="section-featured"]',
              start: 'top 86%',
              once: true,
            },
          });

          gsap.from('.editorial-split-item', {
            y: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '[data-testid="section-invitations"]',
              start: 'top 88%',
              once: true,
            },
          });
        }

        host.setAttribute('data-gsap-ready', 'true');
      }, host);
    });
  }

  ngOnDestroy(): void {
    if (this.gsapCtx) {
      this.gsapCtx.revert();
      this.gsapCtx = null;
    }
  }
}
