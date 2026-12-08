import { Directive, EventEmitter, OnDestroy, Output } from '@angular/core';
import { fromEvent, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, takeUntil } from 'rxjs/operators';

@Directive({
  selector: '[appScrollPosition]',
})
export class ScrollPositionDirective implements OnDestroy {
  @Output() scrollPosition = new EventEmitter<number>();

  private destroy$ = new Subject<void>();

  constructor() {
    if (typeof window !== 'undefined') {
      fromEvent(window, 'scroll')
        .pipe(
          debounceTime(10),
          map(() => window.scrollY || document.documentElement?.scrollTop || 0),
          distinctUntilChanged(),
          takeUntil(this.destroy$)
        )
        .subscribe((y) => this.scrollPosition.emit(y));
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
