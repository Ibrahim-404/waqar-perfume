import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../../app.routes';
import { StoreService } from '../../../core/store/store.service';
import { rankScentsForProfile } from '../data/perfumes.data';
import { HomePage } from './home-page';

describe('HomePage & Scent Recommendation System', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('renders the compact 3-act home page with hero, featured gallery, guarantee, and invitations', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('[data-testid="section-hero"] h1')?.textContent).toContain('وقار');
    expect(el.querySelectorAll('.featured-card').length).toBe(3);
    expect(el.querySelector('[data-testid="guarantee-block"]')).toBeTruthy();
    expect(el.querySelector('[data-testid="section-invitations"]')).toBeTruthy();

    fixture.destroy();
  });

  it('includes distinct bottle images and sensory mood images for all 6 fragrances', () => {
    const ranked = rankScentsForProfile({
      climate: 'hot',
      occasion: 'daily',
      mood: 'aquatic',
      presence: 'intimate',
    });

    const bottleImages = ranked.map((r) => r.perfume.image);
    const moodImages = ranked.map((r) => r.perfume.atmosphereImage);

    expect(new Set(bottleImages).size).toBe(6);
    expect(new Set(moodImages).size).toBe(3);
    expect(bottleImages.every((src) => src.startsWith('/images/'))).toBe(true);
    expect(moodImages.every((src) => src.startsWith('/images/mood-'))).toBe(true);
  });

  it('validates and submits real Egyptian checkout inside StoreService', () => {
    const store = TestBed.inject(StoreService);
    const coolWater = rankScentsForProfile({
      climate: 'hot',
      occasion: 'daily',
      mood: 'aquatic',
      presence: 'intimate',
    })[0].perfume;

    store.addToCart(coolWater, 100);
    expect(store.submitOrder('أ', '123', 'short')).toBe(false);
    expect(store.checkoutError()).toBeTruthy();

    expect(store.submitOrder('أحمد محمود', '01012345678', 'المعادي شارع 9 مبنى 12')).toBe(true);
    expect(store.confirmedOrder()?.orderCode).toMatch(/^WQ-\d{4}$/);
    expect(store.cartCount()).toBe(0);
  });

  it('ranks scents accurately via weighted recommendation scoring', () => {
    const summerDaily = rankScentsForProfile({
      climate: 'hot',
      occasion: 'daily',
      mood: 'aquatic',
      presence: 'intimate',
    });
    expect(summerDaily[0].perfume.id).toBe('cool-water');
    expect(summerDaily[0].matchPercent).toBeGreaterThanOrEqual(90);

    const royalAged = rankScentsForProfile({
      climate: 'formal-night',
      occasion: 'evening',
      mood: 'aged-oud',
      presence: 'bold',
    });
    expect(royalAged[0].perfume.id).toBe('oud-ispahan');
    expect(royalAged[0].reasons.length).toBeGreaterThanOrEqual(2);
  });

  it('calculates cart delivery fees and free threshold inside StoreService', () => {
    const store = TestBed.inject(StoreService);
    const coolWater = rankScentsForProfile({
      climate: 'hot',
      occasion: 'daily',
      mood: 'aquatic',
      presence: 'intimate',
    })[0].perfume;

    store.addToCart(coolWater, 100);
    expect(store.cartCount()).toBe(1);
    expect(store.cartSubtotal()).toBe(490);
    expect(store.deliveryFee()).toBe(60);
    expect(store.cartTotal()).toBe(550);

    store.addToCart(coolWater, 100);
    expect(store.cartSubtotal()).toBe(980);
    expect(store.deliveryFee()).toBe(0);
    expect(store.cartTotal()).toBe(980);
  });
});
