import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import {
  ScrollProgressService,
  clamp,
  computeScrollChoreography,
} from './scroll-progress.service';

describe('computeScrollChoreography', () => {
  it('clamps out-of-range and NaN progress values safely', () => {
    const low = computeScrollChoreography(-2);
    const zero = computeScrollChoreography(0);
    const high = computeScrollChoreography(3);
    const one = computeScrollChoreography(1);
    const nanCase = computeScrollChoreography(Number.NaN);

    expect(low).toEqual(zero);
    expect(high).toEqual(one);
    expect(nanCase).toEqual(zero);
  });

  it('produces monotonic showcase rotationY and expected endpoint bounds', () => {
    const start = computeScrollChoreography(0);
    const mid = computeScrollChoreography(0.5);
    const end = computeScrollChoreography(1);

    expect(start.rotationY).toBeCloseTo(-0.35, 3);
    expect(end.rotationY).toBeCloseTo(2.05, 3);
    expect(start.rotationY).toBeLessThan(mid.rotationY);
    expect(mid.rotationY).toBeLessThan(end.rotationY);
    expect(mid.rotationY - start.rotationY).toBeGreaterThan(0.5);
    expect(end.rotationY - mid.rotationY).toBeGreaterThan(0.5);
  });

  it('lifts the bottle cap in the middle olfactory beat and settles at endpoints', () => {
    const start = computeScrollChoreography(0);
    const peak = computeScrollChoreography(0.525);
    const end = computeScrollChoreography(1);

    expect(start.capLift).toBe(0);
    expect(peak.capLift).toBeGreaterThan(0.24);
    expect(peak.capLift).toBeLessThanOrEqual(0.281);
    expect(end.capLift).toBe(0);
  });

  it('dollies cameraZ closer at mid-scroll and warms rim intensity', () => {
    const start = computeScrollChoreography(0);
    const mid = computeScrollChoreography(0.5);
    const end = computeScrollChoreography(1);

    expect(start.cameraZ).toBeCloseTo(5.2, 3);
    expect(mid.cameraZ).toBeCloseTo(4.3, 3);
    expect(end.cameraZ).toBeCloseTo(4.8, 3);
    expect(start.rimIntensity).toBeCloseTo(1.4, 3);
    expect(end.rimIntensity).toBeCloseTo(2.6, 3);
  });
});

describe('clamp', () => {
  it('bounds numbers inside [min, max]', () => {
    expect(clamp(0.5, 0, 1)).toBe(0.5);
    expect(clamp(-1, 0, 1)).toBe(0);
    expect(clamp(5, 0, 1)).toBe(1);
    expect(clamp(Number.POSITIVE_INFINITY, 0, 1)).toBe(0);
  });
});

describe('ScrollProgressService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('initializes safely in jsdom and notifies subscribers on subscribe', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ScrollProgressService);
    const received: number[] = [];

    const unsubscribe = service.subscribe((p) => received.push(p));
    expect(received.length).toBe(1);
    expect(received[0]).toBeGreaterThanOrEqual(0);
    expect(received[0]).toBeLessThanOrEqual(1);

    unsubscribe();
    service.ngOnDestroy();
  });

  it('computes normalized targetProgress from window.scrollY and converges smoothly', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 3000,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      writable: true,
      value: 1000,
    });

    const rafCallbacks: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    TestBed.configureTestingModule({});
    const service = TestBed.inject(ScrollProgressService);
    const values: number[] = [];
    service.subscribe((v) => values.push(v));

    window.scrollY = 1000;
    window.dispatchEvent(new Event('scroll'));
    expect(service.targetProgress).toBeCloseTo(0.5, 3);

    // Simulate ~30 FPS frames for ~600ms until damped progress snaps to 0.5
    let now = performance.now();
    for (let i = 0; i < 25 && rafCallbacks.length > 0; i++) {
      const cb = rafCallbacks.shift()!;
      now += 32;
      cb(now);
    }

    expect(service.currentProgress).toBeCloseTo(0.5, 3);
    expect(values[values.length - 1]).toBeCloseTo(0.5, 3);

    service.ngOnDestroy();
  });

  it('handles maxScroll = 0 (non-scrollable viewport) without NaN or Infinity', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 800,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      writable: true,
      value: 250,
    });

    TestBed.configureTestingModule({});
    const service = TestBed.inject(ScrollProgressService);

    expect(service.targetProgress).toBe(0);
    expect(service.currentProgress).toBe(0);

    window.dispatchEvent(new Event('scroll'));
    expect(service.targetProgress).toBe(0);
    expect(service.currentProgress).toBe(0);

    service.ngOnDestroy();
  });

  it('converges deterministically across rapid scroll jumps with clamped dt', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 3000,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      writable: true,
      value: 0,
    });

    const rafCallbacks: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    TestBed.configureTestingModule({});
    const service = TestBed.inject(ScrollProgressService);

    let now = performance.now();
    for (const ratio of [0.95, 0.1, 0.8]) {
      window.scrollY = Math.round(2000 * ratio);
      window.dispatchEvent(new Event('scroll'));
      if (rafCallbacks.length > 0) {
        now += 200; // Large gap clamped to dt <= 0.05
        rafCallbacks.shift()!(now);
      }
      expect(Number.isFinite(service.currentProgress)).toBe(true);
      expect(service.currentProgress).toBeGreaterThanOrEqual(0);
      expect(service.currentProgress).toBeLessThanOrEqual(1);
    }

    for (let i = 0; i < 30 && rafCallbacks.length > 0; i++) {
      now += 32;
      rafCallbacks.shift()!(now);
    }

    expect(service.targetProgress).toBeCloseTo(0.8, 3);
    expect(service.currentProgress).toBeCloseTo(0.8, 3);

    service.ngOnDestroy();
  });

  it('snaps immediately without RAF damping when prefers-reduced-motion is enabled', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 3000,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      writable: true,
      value: 0,
    });

    const originalMatchMedia = Object.getOwnPropertyDescriptor(window, 'matchMedia');
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: (query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });

    try {
      const rafSpy = vi.spyOn(window, 'requestAnimationFrame');

      TestBed.configureTestingModule({});
      const service = TestBed.inject(ScrollProgressService);

      window.scrollY = 1000;
      window.dispatchEvent(new Event('scroll'));

      expect(service.targetProgress).toBeCloseTo(0.5, 3);
      expect(service.currentProgress).toBeCloseTo(0.5, 3);
      expect(rafSpy).not.toHaveBeenCalled();

      service.ngOnDestroy();
    } finally {
      if (originalMatchMedia) {
        Object.defineProperty(window, 'matchMedia', originalMatchMedia);
      } else {
        delete (window as unknown as Record<string, unknown>)['matchMedia'];
      }
    }
  });
});
