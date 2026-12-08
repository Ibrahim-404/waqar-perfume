import {
  Component,
  ElementRef,
  NgZone,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { StoreService } from '../../core/store/store.service';
import {
  FinderClimate,
  FinderMood,
  FinderOccasion,
  FinderPresence,
  LocalizedText,
  rankScentsForProfile,
} from '../home/data/perfumes.data';

interface ChoiceItem<T extends string> {
  readonly value: T;
  readonly label: LocalizedText;
  readonly hint: LocalizedText;
}

@Component({
  selector: 'app-finder-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './finder-page.html',
  styleUrl: './finder-page.scss',
})
export class FinderPage {
  readonly store = inject(StoreService);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);

  readonly step = signal<number>(1);
  readonly completed = signal(false);

  readonly climate = signal<FinderClimate | null>(null);
  readonly occasion = signal<FinderOccasion | null>(null);
  readonly mood = signal<FinderMood | null>(null);
  readonly presence = signal<FinderPresence | null>(null);

  readonly climateChoices: readonly ChoiceItem<FinderClimate>[] = [
    {
      value: 'hot',
      label: { ar: 'صيف وحرارة نهارية', en: 'Warm Summer Days' },
      hint: { ar: 'أجواء مشمسة تحتاج انتعاشًا وخفة', en: 'Bright sunlight needing crisp clarity' },
    },
    {
      value: 'mild',
      label: { ar: 'أجواء معتدلة طوال العام', en: 'Mild Year-Round Air' },
      hint: { ar: 'توازن يلائم النهار وبداية المساء', en: 'Balanced transition from day to dusk' },
    },
    {
      value: 'cold',
      label: { ar: 'شتاء وأمسيات باردة', en: 'Cold Winter Air' },
      hint: { ar: 'طقس بارد يُظهر دفء التوابل والعنبر', en: 'Crisp nights that lift spice and amber' },
    },
    {
      value: 'formal-night',
      label: { ar: 'ليالٍ ومناسبات خاصة', en: 'Ceremonial Nights' },
      hint: { ar: 'أجواء احتفالية تتطلب حضورًا فخمًا', en: 'Grand occasions calling for deep majesty' },
    },
  ];

  readonly occasionChoices: readonly ChoiceItem<FinderOccasion>[] = [
    {
      value: 'work',
      label: { ar: 'العمل والاجتماعات', en: 'Work & Meetings' },
      hint: { ar: 'حضور مهني متزن بدون إزعاج', en: 'Refined confidence for indoor settings' },
    },
    {
      value: 'daily',
      label: { ar: 'الخروجات اليومية', en: 'Everyday Wear' },
      hint: { ar: 'راحة ونظافة تدوم لساعات', en: 'Effortless daily comfort and freshness' },
    },
    {
      value: 'formal',
      label: { ar: 'اللقاءات الرسمية والمجالس', en: 'Formal Receptions' },
      hint: { ar: 'طابع رصين يفرض هيبته بهدوء', en: 'Dignified composure for formal hosting' },
    },
    {
      value: 'evening',
      label: { ar: 'السهرات والأفراح', en: 'Evenings & Galas' },
      hint: { ar: 'فوحان واضح وأثر يبقى طويلًا', en: 'Radiant sillage built to stand out' },
    },
  ];

  readonly moodChoices: readonly ChoiceItem<FinderMood>[] = [
    {
      value: 'aquatic',
      label: { ar: 'انتعاش مائي ونظافة', en: 'Clean Aquatic & Citrus' },
      hint: { ar: 'نسيم البحر، النعناع، والبرغموت', en: 'Sea breeze, mint, and bright zest' },
    },
    {
      value: 'spicy-wood',
      label: { ar: 'توابل وأخشاب عصرية', en: 'Modern Spice & Woods' },
      hint: { ar: 'فلفل، هيل، أرز، وأمبروكسان', en: 'Cracked pepper, cardamom, and cedar' },
    },
    {
      value: 'warm-amber',
      label: { ar: 'دفء عنبري وزعفران', en: 'Luminous Amber & Saffron' },
      hint: { ar: 'زعفران، عنبر أبيض، ودفء مخملي', en: 'Saffron threads and crystalline amber' },
    },
    {
      value: 'aged-oud',
      label: { ar: 'عود شرقي معتّق', en: 'Aged Oriental Oud' },
      hint: { ar: 'عود مدخّن، لُبان، وورد دمشقي', en: 'Resinous oud, frankincense, and rose' },
    },
  ];

  readonly presenceChoices: readonly ChoiceItem<FinderPresence>[] = [
    {
      value: 'intimate',
      label: { ar: 'قريب وهادئ', en: 'Intimate & Subtle' },
      hint: { ar: 'هالة لطيفة لا تطغى على المحيطين', en: 'Close skin scent with quiet elegance' },
    },
    {
      value: 'balanced',
      label: { ar: 'متزن طوال اليوم', en: 'Balanced All-Day' },
      hint: { ar: 'ثبات ممتاز وفوحان معتدل محسوب', en: 'Steady projection from morning to dusk' },
    },
    {
      value: 'bold',
      label: { ar: 'فواح ولافت للأنظار', en: 'Bold & Commanding' },
      hint: { ar: 'يملأ المكان ويدوم لأكثر من 10 ساعات', en: 'High-impact trail lasting 10+ hours' },
    },
  ];

  readonly rankedResults = computed(() =>
    rankScentsForProfile({
      climate: this.climate() ?? 'hot',
      occasion: this.occasion() ?? 'daily',
      mood: this.mood() ?? 'aquatic',
      presence: this.presence() ?? 'balanced',
    }),
  );

  readonly topMatch = computed(() => this.rankedResults()[0]);
  readonly altMatch = computed(() => this.rankedResults()[1]);

  pickClimate(value: FinderClimate): void {
    this.climate.set(value);
    this.goToStep(2);
  }

  pickOccasion(value: FinderOccasion): void {
    this.occasion.set(value);
    this.goToStep(3);
  }

  pickMood(value: FinderMood): void {
    this.mood.set(value);
    this.goToStep(4);
  }

  pickPresence(value: FinderPresence): void {
    this.presence.set(value);
    this.completed.set(true);
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    this.animateStep('.finder-results-stage');
  }

  goToStep(nextStep: number): void {
    this.completed.set(false);
    this.step.set(nextStep);
    this.animateStep('.finder-stage');
  }

  restart(): void {
    this.climate.set(null);
    this.occasion.set(null);
    this.mood.set(null);
    this.presence.set(null);
    this.completed.set(false);
    this.step.set(1);
    this.animateStep('.finder-stage');
  }

  private animateStep(selector: string): void {
    if (
      typeof window === 'undefined' ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }
    this.ngZone.runOutsideAngular(() => {
      requestAnimationFrame(() => {
        const el = this.hostRef.nativeElement.querySelector(selector);
        if (el) {
          gsap.fromTo(
            el,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, ease: 'power2.out', clearProps: 'transform,opacity' },
          );
        }
      });
    });
  }
}
