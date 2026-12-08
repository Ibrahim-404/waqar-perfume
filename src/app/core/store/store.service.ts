import { Injectable, computed, signal } from '@angular/core';
import { SiteLang, UI_COPY } from '../../features/home/data/i18n.data';
import {
  DELIVERY_REGIONS,
  FREE_DELIVERY_THRESHOLD_EGP,
  LocalizedText,
  PerfumeItem,
  VolumeMl,
} from '../../features/home/data/perfumes.data';

export type PaymentMethod = 'cod' | 'instapay';

export interface CartLineItem {
  readonly lineKey: string;
  readonly perfume: PerfumeItem;
  readonly volumeMl: VolumeMl;
  readonly unitPrice: number;
  readonly quantity: number;
}

export interface OrderConfirmation {
  readonly orderCode: string;
  readonly customerName: string;
  readonly phone: string;
  readonly address: string;
  readonly regionLabel: LocalizedText;
  readonly paymentMethod: PaymentMethod;
  readonly totalEgp: number;
  readonly itemsCount: number;
}

const EGYPT_PHONE_PATTERN = /^01[0125][0-9]{8}$/;

@Injectable({
  providedIn: 'root',
})
export class StoreService {
  readonly lang = signal<SiteLang>('ar');
  readonly copy = computed(() => UI_COPY[this.lang()]);

  readonly mobileMenuOpen = signal(false);
  readonly cartOpen = signal(false);
  readonly cartItems = signal<readonly CartLineItem[]>([]);
  readonly selectedRegionId = signal<string>(DELIVERY_REGIONS[0].id);
  readonly paymentMethod = signal<PaymentMethod>('cod');
  readonly checkoutError = signal('');
  readonly confirmedOrder = signal<OrderConfirmation | null>(null);

  readonly deliveryRegions = DELIVERY_REGIONS;
  readonly freeDeliveryThreshold = FREE_DELIVERY_THRESHOLD_EGP;

  readonly cartCount = computed(() =>
    this.cartItems().reduce((sum, entry) => sum + entry.quantity, 0),
  );
  readonly cartSubtotal = computed(() =>
    this.cartItems().reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0),
  );
  readonly selectedDelivery = computed(
    () =>
      DELIVERY_REGIONS.find((r) => r.id === this.selectedRegionId()) ?? DELIVERY_REGIONS[0],
  );
  readonly deliveryFee = computed(() => {
    const sub = this.cartSubtotal();
    if (sub === 0 || sub >= FREE_DELIVERY_THRESHOLD_EGP) {
      return 0;
    }
    return this.selectedDelivery().feeEgp;
  });
  readonly remainingForFreeDelivery = computed(() =>
    Math.max(0, FREE_DELIVERY_THRESHOLD_EGP - this.cartSubtotal()),
  );
  readonly cartTotal = computed(() => this.cartSubtotal() + this.deliveryFee());

  t(value: LocalizedText): string {
    return value[this.lang()];
  }

  toggleLang(): void {
    const next: SiteLang = this.lang() === 'ar' ? 'en' : 'ar';
    this.lang.set(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
      document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    }
    if (this.checkoutError()) {
      this.checkoutError.set(this.copy().checkoutValidationError);
    }
  }

  setMobileMenu(open: boolean): void {
    this.mobileMenuOpen.set(open);
  }

  toggleCart(open: boolean): void {
    this.cartOpen.set(open);
  }

  addToCart(perfume: PerfumeItem, volumeMl: VolumeMl): void {
    const unitPrice = perfume.prices[volumeMl];
    const lineKey = `${perfume.id}:${volumeMl}`;

    this.confirmedOrder.set(null);
    this.checkoutError.set('');
    this.cartItems.update((items) => {
      const existing = items.find((entry) => entry.lineKey === lineKey);
      if (existing) {
        return items.map((entry) =>
          entry.lineKey === lineKey ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }
      return [...items, { lineKey, perfume, volumeMl, unitPrice, quantity: 1 }];
    });
    this.cartOpen.set(true);
  }

  updateQuantity(lineKey: string, delta: number): void {
    this.confirmedOrder.set(null);
    this.cartItems.update((items) =>
      items
        .map((entry) =>
          entry.lineKey === lineKey ? { ...entry, quantity: entry.quantity + delta } : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }

  selectDeliveryRegion(regionId: string): void {
    this.selectedRegionId.set(regionId);
  }

  selectPaymentMethod(method: PaymentMethod): void {
    this.paymentMethod.set(method);
  }

  submitOrder(rawName: string, rawPhone: string, rawAddress: string): boolean {
    if (this.cartItems().length === 0) {
      return false;
    }

    const name = rawName.trim();
    const phone = rawPhone.replace(/\s+/g, '').trim();
    const address = rawAddress.trim();

    if (name.length < 2 || !EGYPT_PHONE_PATTERN.test(phone) || address.length < 6) {
      this.checkoutError.set(this.copy().checkoutValidationError);
      return false;
    }

    const itemsCount = this.cartCount();
    const totalEgp = this.cartTotal();
    const suffix = String((Date.now() % 9000) + 1000);

    this.checkoutError.set('');
    this.confirmedOrder.set({
      orderCode: `WQ-${suffix}`,
      customerName: name,
      phone,
      address,
      regionLabel: this.selectedDelivery().label,
      paymentMethod: this.paymentMethod(),
      totalEgp,
      itemsCount,
    });
    this.cartItems.set([]);
    return true;
  }

  resetConfirmation(): void {
    this.confirmedOrder.set(null);
    this.cartOpen.set(false);
  }

  formatPrice(amount: number): string {
    return `${amount.toLocaleString('en-US')} ${this.copy().currency}`;
  }
}
