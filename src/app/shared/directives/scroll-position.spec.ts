import { ScrollPositionDirective } from './scroll-position';

describe('ScrollPositionDirective', () => {
  it('should create an instance', () => {
    const directive = new ScrollPositionDirective();
    expect(directive).toBeTruthy();
    directive.ngOnDestroy();
  });
});
