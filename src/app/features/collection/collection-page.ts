import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { StoreService } from '../../core/store/store.service';
import {
  PerfumeLine,
  PerfumeSeason,
  WAQAR_PERFUMES,
} from '../home/data/perfumes.data';

@Component({
  selector: 'app-collection-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './collection-page.html',
  styleUrl: './collection-page.scss',
})
export class CollectionPage implements AfterViewInit, OnDestroy {
  readonly store = inject(StoreService);
  readonly selectedLine = signal<PerfumeLine>('all');
  readonly selectedSeason = signal<PerfumeSeason>('all');

  readonly filteredPerfumes = computed(() => {
    const line = this.selectedLine();
    const season = this.selectedSeason();
    return WAQAR_PERFUMES.filter(
      (item) =>
        (line === 'all' || item.line === line) &&
        (season === 'all' || item.season === season),
    );
  });

  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);
  private gsapCtx: gsap.Context | null = null;
  private reducedMotion = false;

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
        gsap.from('.catalog-card', {
          y: 26,
          opacity: 0,
          duration: 0.7,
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

  setLine(line: PerfumeLine): void {
    this.selectedLine.set(line);
    this.animateGrid();
  }

  setSeason(season: PerfumeSeason): void {
    this.selectedSeason.set(season);
    this.animateGrid();
  }

  private animateGrid(): void {
    if (this.reducedMotion || typeof window === 'undefined') {
      return;
    }
    this.ngZone.runOutsideAngular(() => {
      requestAnimationFrame(() => {
        const cards = this.hostRef.nativeElement.querySelectorAll('.catalog-card');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.38, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' },
          );
        }
      });
    });
  }
}
