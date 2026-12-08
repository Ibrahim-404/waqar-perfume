import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { gsap } from 'gsap';
import { ScrollPositionDirective } from '../../shared/directives/scroll-position';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ScrollPositionDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero implements OnInit, OnDestroy {
  private scroll$ = new Subject<number>();
  brandName = 'وقار';
  scrollY = 0;

  ngOnInit() {
    this.scroll$.pipe(debounceTime(50)).subscribe(y => {
      this.scrollY = y;
      this.applyScrollEffects(y);
    });
  }

  onScroll(y: number) {
    this.scroll$.next(y);
  }

  private applyScrollEffects(y: number) {
    gsap.to('.bottle', { y: -y * 0.2, duration: 0.3, ease: 'power2.out' });
  }

  ngOnDestroy() {
    this.scroll$.complete();
  }
}
