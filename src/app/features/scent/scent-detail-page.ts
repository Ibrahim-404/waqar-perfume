import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import gsap from 'gsap';
import { map } from 'rxjs';
import { StoreService } from '../../core/store/store.service';
import {
  VOLUME_OPTIONS,
  VolumeMl,
  WAQAR_PERFUMES,
  getComplementaryScents,
  getPerfumeBySlug,
} from '../home/data/perfumes.data';

@Component({
  selector: 'app-scent-detail-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './scent-detail-page.html',
  styleUrl: './scent-detail-page.scss',
})
export class ScentDetailPage implements AfterViewInit, OnDestroy {
  readonly store = inject(StoreService);
  private readonly route = inject(ActivatedRoute);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);
  private gsapCtx: gsap.Context | null = null;
  private reducedMotion = false;

  readonly volumes = VOLUME_OPTIONS;
  readonly selectedVolume = signal<VolumeMl>(50);
  readonly galleryView = signal<'bottle' | 'atmosphere'>('bottle');

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug'))),
    { initialValue: this.route.snapshot.paramMap.get('slug') },
  );

  readonly perfume = computed(() => getPerfumeBySlug(this.slug()) ?? WAQAR_PERFUMES[0]);
  readonly activeImage = computed(() =>
    this.galleryView() === 'bottle' ? this.perfume().image : this.perfume().atmosphereImage,
  );
  readonly selectedPrice = computed(() => this.perfume().prices[this.selectedVolume()]);
  readonly complementary = computed(() => getComplementaryScents(this.perfume().id));
  readonly scoreDots = [1, 2, 3, 4, 5] as const;

  constructor() {
    effect(() => {
      this.slug();
      this.galleryView.set('bottle');
    });
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.reducedMotion) {
      return;
    }
    this.ngZone.runOutsideAngular(() => {
      this.gsapCtx = gsap.context(() => {
        gsap.from('.detail-animate', {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }, this.hostRef.nativeElement);
    });
  }

  ngOnDestroy(): void {
    if (this.gsapCtx) {
      this.gsapCtx.revert();
      this.gsapCtx = null;
    }
  }

  switchGallery(view: 'bottle' | 'atmosphere'): void {
    this.galleryView.set(view);
  }

  selectVolume(vol: VolumeMl): void {
    this.selectedVolume.set(vol);
    if (!this.reducedMotion && typeof window !== 'undefined') {
      this.ngZone.runOutsideAngular(() => {
        requestAnimationFrame(() => {
          const priceEl = this.hostRef.nativeElement.querySelector('[data-testid="detail-price"]');
          if (priceEl) {
            gsap.fromTo(
              priceEl,
              { scale: 1.1 },
              { scale: 1, duration: 0.28, ease: 'power2.out', clearProps: 'transform' },
            );
          }
        });
      });
    }
  }

  addSelectedToCart(): void {
    this.store.addToCart(this.perfume(), this.selectedVolume());
  }
}
