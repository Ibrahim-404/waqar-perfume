import { Injectable, NgZone, OnDestroy, inject } from '@angular/core';

export interface ScrollChoreography {
  readonly progress: number;
  readonly rotationY: number;
  readonly rotationX: number;
  readonly rotationZ: number;
  readonly positionY: number;
  readonly capLift: number;
  readonly cameraZ: number;
  readonly rimIntensity: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0To1: number): number {
  const t = clamp(edge0To1, 0, 1);
  return t * t * (3 - 2 * t);
}

export function computeScrollChoreography(progress: number): ScrollChoreography {
  const p = clamp(progress, 0, 1);

  const rotationY = -0.35 + 2.4 * p;
  const rotationX = 0.06 - 0.14 * p;
  const rotationZ = Math.sin(p * Math.PI) * 0.045;
  const positionY = -0.08 + Math.sin(p * Math.PI) * 0.14 - 0.05 * p;

  let capLift = 0;
  if (p > 0.2 && p < 0.85) {
    const t = (p - 0.2) / 0.65;
    capLift = 0.28 * Math.pow(Math.sin(t * Math.PI), 1.4);
  }

  const cameraZ =
    p <= 0.5
      ? 5.2 - 0.9 * smoothstep(p / 0.5)
      : 4.3 + 0.5 * smoothstep((p - 0.5) / 0.5);

  const rimIntensity = 1.4 + 1.2 * smoothstep(p);

  return {
    progress: p,
    rotationY,
    rotationX,
    rotationZ,
    positionY,
    capLift,
    cameraZ,
    rimIntensity,
  };
}

export type ScrollProgressListener = (progress: number) => void;

@Injectable({
  providedIn: 'root',
})
export class ScrollProgressService implements OnDestroy {
  private readonly ngZone = inject(NgZone);
  private readonly listeners = new Set<ScrollProgressListener>();

  private current = 0;
  private target = 0;
  private rafId: number | null = null;
  private lastTime = 0;
  private destroyed = false;
  private listenersAttached = false;
  private prefersReducedMotion = false;

  private readonly onScrollOrResize = (): void => {
    this.syncTargetFromWindow();
  };

  constructor() {
    this.initBrowserListeners();
  }

  get currentProgress(): number {
    return this.current;
  }

  get targetProgress(): number {
    return this.target;
  }

  subscribe(listener: ScrollProgressListener): () => void {
    this.listeners.add(listener);
    listener(this.current);
    return () => {
      this.listeners.delete(listener);
    };
  }

  refresh(): void {
    this.syncTargetFromWindow();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.listeners.clear();

    if (this.rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    if (this.listenersAttached && typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.onScrollOrResize);
      window.removeEventListener('resize', this.onScrollOrResize);
      this.listenersAttached = false;
    }
  }

  private initBrowserListeners(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    if (typeof window.matchMedia === 'function') {
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScrollOrResize, { passive: true });
      window.addEventListener('resize', this.onScrollOrResize, { passive: true });
      this.listenersAttached = true;
      this.syncTargetFromWindow();
      this.current = this.target;
    });
  }

  private syncTargetFromWindow(): void {
    if (this.destroyed || typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const docEl = document.documentElement;
    const scrollHeight = docEl ? docEl.scrollHeight : 0;
    const maxScroll = Math.max(0, scrollHeight - window.innerHeight);
    this.target = maxScroll > 0 ? clamp(window.scrollY / maxScroll, 0, 1) : 0;

    if (this.prefersReducedMotion || typeof requestAnimationFrame !== 'function') {
      this.current = this.target;
      this.notify();
      return;
    }

    if (Math.abs(this.target - this.current) < 0.0005) {
      this.current = this.target;
      this.notify();
      return;
    }

    if (this.rafId === null) {
      this.lastTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
      this.rafId = requestAnimationFrame(this.step);
    }
  }

  private readonly step = (now: number): void => {
    this.rafId = null;
    if (this.destroyed) {
      return;
    }

    const dt = Math.min(Math.max((now - this.lastTime) / 1000, 0.001), 0.05);
    this.lastTime = now;

    const lambda = 12;
    const alpha = 1 - Math.exp(-lambda * dt);
    this.current += (this.target - this.current) * alpha;

    if (Math.abs(this.target - this.current) < 0.0005) {
      this.current = this.target;
      this.notify();
      return;
    }

    this.notify();
    if (typeof requestAnimationFrame === 'function') {
      this.rafId = requestAnimationFrame(this.step);
    }
  };

  private notify(): void {
    for (const listener of this.listeners) {
      listener(this.current);
    }
  }
}
